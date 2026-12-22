"use client";

import { ArrowUp, CalendarClock, Clock, Receipt, RotateCcw, Sparkles, X, type LucideIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";
import { BookingCard, type Booked } from "@/components/assistant/booking-card";
import { MessageText } from "@/components/assistant/message-text";
import { OPEN_ASSISTANT_EVENT, type OpenAssistantDetail } from "@/components/assistant/open-assistant";
import { Orb } from "@/components/assistant/orb";
import type { AssistantEvent, Availability, ChatTurn } from "@/lib/assistant/types";
import { cn } from "@/lib/cn";

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  status: "streaming" | "done" | "error";
  availability?: Availability;
  booked?: Booked;
};

const suggestions: Array<{ label: string; icon: LucideIcon; highlight?: boolean }> = [
  { label: "Is there a call slot today?", icon: CalendarClock, highlight: true },
  { label: "What could you automate for us?", icon: Sparkles },
  { label: "How much does a project cost?", icon: Receipt },
  { label: "How long until it's live?", icon: Clock },
];

const NUDGE_KEY = "assistant-nudged";
const NUDGE_DELAY = 14_000;
const MAX_INPUT = 1000;

let counter = 0;
const nextId = () => `m${Date.now().toString(36)}${(counter++).toString(36)}`;

/** The conversation as the API sees it: text only, with notes about the cards. */
function toTurns(messages: Message[]): ChatTurn[] {
  return messages
    .filter((message) => message.status !== "error" && message.text.trim())
    .map((message) => {
      let content = message.text;
      if (message.availability) content += "\n\n(A booking card with the free times was shown.)";
      if (message.booked) content += `\n\n(The visitor booked a call for ${message.booked.when}.)`;
      return { role: message.role, content };
    });
}

const isSmallScreen = () => window.matchMedia("(max-width: 639px)").matches;

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [nudge, setNudge] = useState(false);
  // On phones the launcher waits until the hero's own buttons have scrolled away.
  const [pastHero, setPastHero] = useState(false);

  const messagesRef = useRef<Message[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const update = useCallback((id: string, change: (message: Message) => Message) => {
    setMessages((current) => current.map((message) => (message.id === id ? change(message) : message)));
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim().slice(0, MAX_INPUT);
      if (!text || abortRef.current) return;

      const user: Message = { id: nextId(), role: "user", text, status: "done" };
      const reply: Message = { id: nextId(), role: "assistant", text: "", status: "streaming" };
      const history = [...messagesRef.current, user];
      setMessages([...history, reply]);
      setInput("");
      setBusy(true);
      setAnnouncement("");
      stickToBottom.current = true;

      const controller = new AbortController();
      abortRef.current = controller;
      let full = "";
      try {
        const response = await fetch("/api/assistant", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            messages: toTurns(history),
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          }),
          signal: controller.signal,
        });
        if (!response.ok || !response.body) {
          const body = (await response.json().catch(() => null)) as { error?: string } | null;
          throw new Error(body?.error ?? "Something went wrong. Please try again.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.trim()) continue;
            const event = JSON.parse(line) as AssistantEvent;
            if (event.type === "text") {
              full += event.text;
              update(reply.id, (message) => ({ ...message, text: message.text + event.text }));
            } else if (event.type === "availability") {
              update(reply.id, (message) => ({ ...message, availability: event.availability }));
            } else if (event.type === "error") {
              full = event.message;
              update(reply.id, (message) => ({ ...message, text: event.message, status: "error" }));
            }
          }
        }
        update(reply.id, (message) => ({ ...message, status: message.status === "error" ? "error" : "done" }));
      } catch (error) {
        if (controller.signal.aborted) return;
        full = error instanceof Error ? error.message : "Something went wrong. Please try again.";
        update(reply.id, (message) => ({ ...message, text: full, status: "error" }));
      } finally {
        if (abortRef.current === controller) abortRef.current = null;
        setBusy(false);
        setAnnouncement(full);
      }
    },
    [update],
  );

  const show = useCallback(() => {
    setOpen(true);
    setNudge(false);
    try {
      sessionStorage.setItem(NUDGE_KEY, "1");
    } catch {}
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Return focus to the launcher on close, unless the visitor has moved on.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) {
      const active = document.activeElement;
      if (!active || active === document.body || panelRef.current?.contains(active)) launcherRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  const reset = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setBusy(false);
    setMessages([]);
    setAnnouncement("");
    inputRef.current?.focus();
  };

  // Open from buttons elsewhere on the page.
  useEffect(() => {
    const onOpen = (event: Event) => {
      const { prompt } = (event as CustomEvent<OpenAssistantDetail>).detail ?? {};
      show();
      if (prompt) void send(prompt);
    };
    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen);
  }, [send, show]);

  // A one-time hint, once per visit, for people who haven't found the assistant.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(NUDGE_KEY) === "1";
    } catch {}
    if (seen) return;
    const timer = window.setTimeout(() => {
      setNudge(true);
      try {
        sessionStorage.setItem(NUDGE_KEY, "1");
      } catch {}
    }, NUDGE_DELAY);
    return () => window.clearTimeout(timer);
  }, []);

  // Focus on open; lock page scroll while the full-screen sheet is up on phones.
  useEffect(() => {
    if (!open) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    window.setTimeout(() => (coarse ? panelRef.current?.focus() : inputRef.current?.focus()), 50);
    if (!isSmallScreen()) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  // Follow new text, unless the reader has scrolled up.
  useEffect(() => {
    const element = scrollRef.current;
    if (element && stickToBottom.current) element.scrollTop = element.scrollHeight;
  }, [messages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onScroll = () => {
    const element = scrollRef.current;
    if (element) stickToBottom.current = element.scrollHeight - element.scrollTop - element.clientHeight < 48;
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  const onInputKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void send(input);
    }
  };

  const navigateAway = () => {
    if (isSmallScreen()) setOpen(false);
  };

  return (
    <>
      {/* Hint bubble */}
      <div
        data-open={nudge && !open}
        className="fixed right-6 bottom-22 z-40 hidden w-72 origin-bottom-right rounded-lg border border-line-strong bg-raised/85 p-4 pr-10 text-sm text-fg-2 shadow-[0_16px_48px_-16px_var(--bg-0)] backdrop-blur-xl transition-[opacity,translate,scale,visibility] duration-500 ease-out-expo data-[open=false]:invisible data-[open=false]:translate-y-2 data-[open=false]:scale-95 data-[open=false]:opacity-0 sm:block motion-reduce:transition-none"
      >
        <button type="button" onClick={show} className="text-left after:absolute after:inset-0">
          <span className="block font-ui text-fg-1">Questions about a project?</span>
          Ask me anything, or I can check if there&apos;s a call slot today.
        </button>
        <button
          type="button"
          aria-label="Dismiss"
          onClick={() => setNudge(false)}
          className="absolute top-1.5 right-1.5 z-10 flex size-8 items-center justify-center rounded-full text-fg-3 hover:bg-wash hover:text-fg-1"
        >
          <X aria-hidden="true" size={14} />
        </button>
      </div>

      {/* Launcher */}
      <button
        ref={launcherRef}
        type="button"
        aria-expanded={open}
        aria-controls="assistant-panel"
        data-hidden={open}
        // Faded out, not hidden, while the panel is open, so focus can return to it at once.
        tabIndex={open ? -1 : 0}
        data-past-hero={pastHero}
        onClick={show}
        className="group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-3 rounded-full border border-line-strong bg-raised/75 p-2 font-ui text-fg-1 shadow-[0_12px_40px_-12px_var(--bg-0)] backdrop-blur-xl backdrop-saturate-150 transition-[opacity,scale,translate,border-color,visibility] duration-300 ease-out-expo hover:border-fg-4 active:scale-[0.96] data-[hidden=true]:pointer-events-none data-[hidden=true]:scale-90 data-[hidden=true]:opacity-0 max-sm:data-[past-hero=false]:invisible max-sm:data-[past-hero=false]:translate-y-3 max-sm:data-[past-hero=false]:opacity-0 sm:right-6 sm:bottom-6 sm:pr-5"
      >
        <Orb className="size-10 transition-transform duration-500 ease-out-expo group-hover:scale-105" />
        <span className="max-sm:sr-only">Ask us anything</span>
      </button>

      {/* Panel */}
      <div
        ref={panelRef}
        id="assistant-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="assistant-title"
        tabIndex={-1}
        data-open={open}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
        className="surface-dark fixed inset-0 z-60 flex flex-col overflow-hidden bg-raised/90 shadow-[0_24px_80px_-24px_var(--bg-0)] outline-none backdrop-blur-2xl backdrop-saturate-150 transition-[opacity,translate,scale,visibility] duration-500 ease-out-expo data-[open=false]:invisible data-[open=false]:translate-y-4 data-[open=false]:scale-[0.97] data-[open=false]:opacity-0 sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(680px,calc(100dvh-3rem))] sm:w-[400px] sm:origin-bottom-right sm:rounded-xl sm:border sm:border-line-strong motion-reduce:transition-none"
      >
        {/* Soft brand glow at the top of the panel. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-64 w-[28rem] -translate-x-1/2 rounded-full bg-(image:--signal-gradient) opacity-[0.14] blur-[80px]"
        />

        <div className="flex items-center gap-3 border-b border-line px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <Orb busy={busy} className="size-9" />
          <div className="min-w-0 flex-1">
            <h2 id="assistant-title" className="font-ui text-body text-fg-1">
              Assistant
            </h2>
            <p className="flex items-center gap-1.5 text-[12px] text-fg-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
              {busy ? "Thinking…" : "Answers in seconds · Books calls"}
            </p>
          </div>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={reset}
              aria-label="Start a new conversation"
              title="New conversation"
              className="flex size-11 items-center justify-center rounded-full text-fg-3 transition-colors duration-150 hover:bg-wash hover:text-fg-1"
            >
              <RotateCcw aria-hidden="true" size={16} strokeWidth={1.5} />
            </button>
          )}
          <button
            type="button"
            onClick={close}
            aria-label="Close assistant"
            className="flex size-11 items-center justify-center rounded-full text-fg-3 transition-colors duration-150 hover:bg-wash hover:text-fg-1"
          >
            <X aria-hidden="true" size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div ref={scrollRef} onScroll={onScroll} className="flex-1 overflow-y-auto overscroll-contain px-4 py-6">
          {messages.length === 0 ? (
            <div className="flex min-h-full flex-col justify-end gap-6">
              <div>
                <Orb className="mb-6 size-14" />
                <p className="text-h3 text-fg-1">
                  Hi there.
                  <br />
                  <span className="text-fg-3">How can we help?</span>
                </p>
                <p className="mt-3 text-sm text-fg-3">
                  Ask about services, timelines or cost. I can also check when the team is free and book you a call.
                </p>
              </div>
              <ul className="space-y-2">
                {suggestions.map(({ label, icon: Icon, highlight }, index) => (
                  <li key={label} className="animate-bubble-in" style={{ animationDelay: `${120 + index * 60}ms` } as CSSProperties}>
                    <button
                      type="button"
                      onClick={() => void send(label)}
                      className={cn(
                        "flex min-h-12 w-full items-center gap-3 rounded-lg border bg-card/60 px-4 text-left text-sm text-fg-1 transition-[background-color,border-color,scale] duration-200 hover:bg-card-hover active:scale-[0.98]",
                        highlight ? "border-line-strong" : "border-line",
                      )}
                    >
                      <Icon aria-hidden="true" size={16} strokeWidth={1.5} className={highlight ? "text-success" : "text-fg-3"} />
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <ol aria-label="Conversation" className="space-y-5">
              {messages.map((message) =>
                message.role === "user" ? (
                  <li key={message.id} className="flex justify-end animate-bubble-in">
                    <p className="sr-only">You said:</p>
                    <div className="max-w-[85%] rounded-[1.25rem] rounded-br-md bg-inverse px-4 py-2.5 text-body break-words whitespace-pre-wrap text-on-inverse">
                      {message.text}
                    </div>
                  </li>
                ) : (
                  <li key={message.id} className="flex gap-3 animate-bubble-in">
                    <Orb busy={message.status === "streaming"} className="mt-0.5 size-6" />
                    <div className="min-w-0 flex-1 text-body text-fg-2">
                      <p className="sr-only">Assistant:</p>
                      {message.text ? (
                        <div className={cn(message.status === "error" && "text-warning")}>
                          <MessageText text={message.text} onNavigate={navigateAway} />
                        </div>
                      ) : (
                        <span className="flex h-6 items-center gap-1">
                          <span className="sr-only">Assistant is typing</span>
                          {[0, 150, 300].map((delay) => (
                            <span
                              key={delay}
                              aria-hidden="true"
                              style={{ "--typing-delay": `${delay}ms` } as CSSProperties}
                              className="size-1.5 rounded-full bg-fg-2 animate-typing"
                            />
                          ))}
                        </span>
                      )}
                      {message.availability && (
                        <BookingCard
                          availability={message.availability}
                          booked={message.booked}
                          onNavigate={navigateAway}
                          onAvailability={(availability) => update(message.id, (item) => ({ ...item, availability }))}
                          onBooked={(booked) => {
                            update(message.id, (item) => ({ ...item, booked }));
                            setAnnouncement(`You're booked for ${booked.when}.`);
                          }}
                        />
                      )}
                    </div>
                  </li>
                ),
              )}
            </ol>
          )}
        </div>

        {/* Finished replies are read out once, not token by token. */}
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>

        <form onSubmit={onSubmit} className="border-t border-line px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="flex items-end gap-2 rounded-[1.375rem] border border-line-strong bg-field/80 py-1.5 pr-1.5 pl-4 transition-colors duration-150 focus-within:border-fg-3">
            <label htmlFor="assistant-input" className="sr-only">
              Message the assistant
            </label>
            <textarea
              ref={inputRef}
              id="assistant-input"
              rows={1}
              value={input}
              maxLength={MAX_INPUT}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onInputKey}
              placeholder="Ask a question…"
              className="field-sizing-content max-h-32 min-h-9 flex-1 resize-none bg-transparent py-1.5 text-body text-fg-1 outline-none placeholder:text-fg-3"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={!input.trim() || busy}
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-inverse text-on-inverse transition-[opacity,scale] duration-200 active:scale-90 disabled:opacity-25"
            >
              <ArrowUp aria-hidden="true" size={18} strokeWidth={2} />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-fg-3">
            AI answers can be wrong. For anything binding, talk to the team.
          </p>
        </form>
      </div>
    </>
  );
}
