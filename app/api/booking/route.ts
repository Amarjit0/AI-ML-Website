import { z } from "zod";
import type { BookingResponse } from "@/lib/assistant/types";
import { bookingRequestSchema, createBooking, getAvailability } from "@/lib/booking";
import { clientKey, rateLimit } from "@/lib/rate-limit";

/** GET /api/booking?tz=Europe/London&days=7 : free call slots. */
export async function GET(request: Request) {
  if (!rateLimit(`availability:${clientKey(request)}`, 30, 10 * 60 * 1000)) {
    return Response.json({ error: "Too many requests." }, { status: 429 });
  }
  const params = new URL(request.url).searchParams;
  const days = z.coerce.number().int().min(1).max(14).catch(7).parse(params.get("days") ?? 7);
  try {
    const availability = await getAvailability({ timeZone: params.get("tz") ?? undefined, daysAhead: days });
    return Response.json(availability, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    console.error("Availability check failed", error);
    return Response.json({ error: "The calendar couldn't be reached." }, { status: 502 });
  }
}

/** POST /api/booking : books a call at one of the free slots. */
export async function POST(request: Request) {
  const reply = (body: BookingResponse, status: number) => Response.json(body, { status });

  if (!rateLimit(`booking:${clientKey(request)}`, 6, 60 * 60 * 1000)) {
    return reply({ ok: false, code: "limited", message: "Too many attempts. Please try again later." }, 429);
  }
  const parsed = bookingRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Please check your details.";
    return reply({ ok: false, code: "invalid", message }, 400);
  }
  // A filled honeypot means a bot: pretend nothing happened.
  if (parsed.data.website) return reply({ ok: false, code: "invalid", message: "Please check your details." }, 400);

  try {
    const result = await createBooking(parsed.data);
    return reply(result, result.ok ? 201 : result.code === "taken" ? 409 : 503);
  } catch (error) {
    console.error("Booking failed", error);
    return reply({ ok: false, code: "unavailable", message: "The calendar didn't respond. Please try again in a moment." }, 503);
  }
}
