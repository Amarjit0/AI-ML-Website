import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { assistantSystemPrompt } from "@/lib/assistant/knowledge";
import { localReply } from "@/lib/assistant/local-answers";
import type { AssistantEvent, Availability, ChatTurn } from "@/lib/assistant/types";
import { describeStart, getAvailability } from "@/lib/booking";
import { clientKey, rateLimit } from "@/lib/rate-limit";

/*
 * The website assistant. Streams newline-delimited JSON events (AssistantEvent).
 * With ANTHROPIC_API_KEY set it answers with Claude; without it, or if the API
 * can't be reached, it falls back to keyword answers from the site's own copy.
 */

const MODEL = process.env.ASSISTANT_MODEL || "claude-opus-5-5";
// Server-side refusal fallbacks exist for these model families only.
const SUPPORTS_FALLBACKS = /^claude-(opus-5|sonnet-5-5|fable-5)/.test(MODEL);
const MAX_HISTORY = 12;
const MAX_TOOL_ROUNDS = 3;

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(2000) }))
    .min(1)
    .max(60),
  timeZone: z.string().max(64).optional(),
});

const availabilityInput = z.object({ days_ahead: z.number().int().min(1).max(14).optional() });

const tools: Anthropic.Beta.BetaTool[] = [
  {
    name: "check_availability",
    description:
      "Checks the team's calendar for free 30-minute call slots and shows the visitor a booking card. Use it whenever the visitor wants to book a call or asks whether a time is free. Returns whether instant booking is available (a free slot soon), the next free time and a summary of the coming days.",
    input_schema: {
      type: "object",
      properties: {
        days_ahead: {
          type: "integer",
          minimum: 1,
          maximum: 14,
          description: "How many days ahead to look. Defaults to 7; use more if the visitor asks about a later date.",
        },
      },
      additionalProperties: false,
    },
    eager_input_streaming: true,
  },
];

let client: Anthropic | null = null;
const getClient = () => (client ??= new Anthropic());
const hasModel = () => Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);

/** What the model learns from a tool call; the visitor sees the full card. */
function describeForModel(availability: Availability): string {
  if (availability.mode === "link") {
    return "Live booking isn't connected. The visitor now sees a button to the booking page.";
  }
  const sample = availability.mode === "sample" ? " These are SAMPLE times for a preview of the site; say so briefly." : "";
  if (!availability.next) {
    return `No free slots in the period checked.${sample} Suggest looking further ahead or using /contact.`;
  }
  const days = availability.days.map((day) => `${day.label}: ${day.slots.length} free`).join("; ");
  return [
    `Instant booking available: ${availability.instant ? `yes (a slot within ${availability.instantWindowHours} hours)` : "no"}.`,
    `Next free time: ${availability.next.day} at ${availability.next.time} (${availability.timeZone}).`,
    `Coming days: ${days}.`,
    `The visitor now sees a booking card with these times and confirms there.${sample}`,
  ].join(" ");
}

/** Keeps the latest turns, starting with a visitor message. */
function trimHistory(turns: ChatTurn[]): ChatTurn[] {
  const recent = turns.slice(-MAX_HISTORY);
  while (recent[0]?.role === "assistant") recent.shift();
  return recent;
}

type Send = (event: AssistantEvent) => void;

async function answerWithClaude(turns: ChatTurn[], timeZone: string | undefined, send: Send, signal: AbortSignal) {
  const messages: Anthropic.Beta.BetaMessageParam[] = turns.map((turn) => ({ role: turn.role, content: turn.content }));

  let saidSomething = false;
  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    let firstInRound = true;
    const stream = getClient().beta.messages.stream(
      {
        model: MODEL,
        max_tokens: 4096,
        output_config: { effort: "low" },
        system: [{ type: "text", text: assistantSystemPrompt, cache_control: { type: "ephemeral" } }],
        tools,
        messages,
        ...(SUPPORTS_FALLBACKS ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const } : {}),
      },
      { signal },
    );
    stream.on("text", (text) => {
      // Text after a tool call starts a new paragraph.
      if (firstInRound && saidSomething) send({ type: "text", text: "\n" });
      firstInRound = false;
      saidSomething = true;
      send({ type: "text", text });
    });
    const message = await stream.finalMessage();

    if (message.stop_reason === "refusal") {
      send({ type: "text", text: "I can't help with that one, but the team is happy to talk it through on a call." });
      return;
    }
    const toolUses = message.content.filter((block): block is Anthropic.Beta.BetaToolUseBlock => block.type === "tool_use");
    if (message.stop_reason !== "tool_use" || toolUses.length === 0) return;

    messages.push({ role: "assistant", content: message.content });
    const results: Anthropic.Beta.BetaToolResultBlockParam[] = [];
    for (const call of toolUses) {
      const input = availabilityInput.safeParse(call.input);
      if (call.name !== "check_availability" || !input.success) {
        results.push({
          type: "tool_result",
          tool_use_id: call.id,
          is_error: true,
          content: JSON.stringify({ INVALID_JSON: JSON.stringify(call.input) }),
        });
        continue;
      }
      try {
        const availability = await getAvailability({ timeZone, daysAhead: input.data.days_ahead });
        send({ type: "availability", availability });
        results.push({ type: "tool_result", tool_use_id: call.id, content: describeForModel(availability) });
      } catch (error) {
        console.error("Availability check failed", error);
        results.push({
          type: "tool_result",
          tool_use_id: call.id,
          is_error: true,
          content: "The calendar couldn't be reached. Offer /contact instead.",
        });
      }
    }
    messages.push({ role: "user", content: results });
  }
}

async function answerLocally(turns: ChatTurn[], timeZone: string | undefined, send: Send) {
  const question = turns.at(-1)?.content ?? "";
  const previous = turns.at(-2)?.role === "assistant" ? (turns.at(-2)?.content ?? "") : "";
  const reply = localReply(question, previous);

  if (!reply.checkAvailability) {
    // Stream in small pieces so it reads like the model-backed version.
    for (const piece of reply.text.match(/\S+\s*/g) ?? []) {
      send({ type: "text", text: piece });
      await new Promise((resolve) => setTimeout(resolve, 18));
    }
    return;
  }

  const availability = await getAvailability({ timeZone });
  let text: string;
  if (availability.mode === "link") {
    text = "You can pick a time that suits you on our booking page.";
  } else if (!availability.next) {
    text = "There are no free slots this week. You can still reach the team through /contact.";
  } else {
    const when = describeStart(availability.next.start, availability.timeZone);
    text = availability.instant
      ? `Good news: instant booking is available. The next free slot is ${when.charAt(0).toLowerCase()}${when.slice(1)}. Pick a time below.`
      : `The next free slot is ${when}. Pick a time below.`;
  }
  send({ type: "text", text });
  send({ type: "availability", availability });
}

export async function POST(request: Request) {
  if (!rateLimit(`assistant:${clientKey(request)}`, 30, 10 * 60 * 1000)) {
    return Response.json({ error: "Too many messages. Please wait a few minutes." }, { status: 429 });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request." }, { status: 400 });
  const turns = trimHistory(parsed.data.messages);
  if (turns.at(-1)?.role !== "user") return Response.json({ error: "Invalid request." }, { status: 400 });
  const { timeZone } = parsed.data;

  // Stops the model call when the visitor closes the chat or leaves the page.
  const abort = new AbortController();
  request.signal.addEventListener("abort", () => abort.abort());

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send: Send = (event) => {
        if (abort.signal.aborted) return;
        try {
          controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
        } catch {
          abort.abort();
        }
      };
      let sentAnything = false;
      const tracked: Send = (event) => {
        sentAnything = true;
        send(event);
      };
      try {
        if (hasModel()) {
          try {
            await answerWithClaude(turns, timeZone, tracked, abort.signal);
          } catch (error) {
            if (abort.signal.aborted) return;
            if (error instanceof Anthropic.RateLimitError) console.warn("Assistant rate limited by the API");
            else if (error instanceof Anthropic.AuthenticationError) console.error("Assistant API key rejected");
            else if (error instanceof Anthropic.APIConnectionError) console.error("Assistant couldn't reach the API:", error.message);
            else if (error instanceof Anthropic.APIError) console.error(`Assistant API error ${error.status}:`, error.message);
            else console.error("Assistant failed", error);
            // Fall back to the site's own answers if nothing was said yet.
            if (!sentAnything) await answerLocally(turns, timeZone, tracked);
            else tracked({ type: "error", message: "Sorry, I lost my train of thought. Please ask again." });
          }
        } else {
          await answerLocally(turns, timeZone, tracked);
        }
      } catch (error) {
        console.error("Assistant failed", error);
        send({ type: "error", message: "Something went wrong on our side. You can still book a call or use the contact page." });
      } finally {
        if (!abort.signal.aborted) {
          send({ type: "done" });
          controller.close();
        }
      }
    },
    cancel() {
      abort.abort();
    },
  });

  return new Response(body, {
    headers: {
      "content-type": "application/x-ndjson; charset=utf-8",
      "cache-control": "no-store",
      "x-accel-buffering": "no",
    },
  });
}
