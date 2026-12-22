import { z } from "zod";
import type { Availability, AvailabilityDay, BookingResponse, SlotOption } from "@/lib/assistant/types";
import { siteConfig } from "@/lib/site-config";

/*
 * Call booking through the Cal.com API (v2). Server only: it reads secrets.
 *
 * Modes:
 *   live    CAL_EVENT_TYPE_ID is set: real slots, real bookings.
 *   sample  not configured, in development: made-up slots, nothing is booked.
 *   link    not configured, in production: send visitors to the booking page.
 */

const CAL_API = process.env.CAL_API_URL || "https://api.cal.com/v2";
const CAL_API_KEY = process.env.CAL_API_KEY || "";
const EVENT_TYPE_ID = Number(process.env.CAL_EVENT_TYPE_ID) || 0;

/** A slot starting within this many hours counts as "instant". */
const INSTANT_WINDOW_HOURS = Number(process.env.BOOKING_INSTANT_HOURS) || 24;
const MAX_DAYS = 5;
const MAX_SLOTS_PER_DAY = 8;
const LOCALE = "en-GB";

export type BookingMode = Availability["mode"];

export function bookingMode(): BookingMode {
  if (EVENT_TYPE_ID) return "live";
  return process.env.NODE_ENV === "development" ? "sample" : "link";
}

/** Returns `zone` if the runtime knows it, otherwise UTC. */
export function safeTimeZone(zone: string | undefined): string {
  if (!zone) return "UTC";
  try {
    new Intl.DateTimeFormat(LOCALE, { timeZone: zone });
    return zone;
  } catch {
    return "UTC";
  }
}

function calHeaders(version: string): HeadersInit {
  return {
    "cal-api-version": version,
    "content-type": "application/json",
    ...(CAL_API_KEY ? { authorization: `Bearer ${CAL_API_KEY}` } : {}),
  };
}

// The docs describe each slot as a string or as { start }; accept both.
const slotsSchema = z.object({
  data: z.record(z.string(), z.array(z.union([z.string(), z.object({ start: z.string() })]))),
});

async function liveSlots(from: Date, to: Date, timeZone: string): Promise<string[]> {
  const url = new URL(`${CAL_API}/slots`);
  url.searchParams.set("eventTypeId", String(EVENT_TYPE_ID));
  url.searchParams.set("start", from.toISOString());
  url.searchParams.set("end", to.toISOString());
  url.searchParams.set("timeZone", timeZone);
  const response = await fetch(url, {
    headers: calHeaders("2024-09-04"),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Cal.com slots request failed: ${response.status}`);
  const { data } = slotsSchema.parse(await response.json());
  return Object.values(data)
    .flat()
    .map((slot) => new Date(typeof slot === "string" ? slot : slot.start).toISOString());
}

/* ---------- Sample slots, for local development only ---------- */

/** Offset of `zone` from UTC at `date`, in milliseconds. */
function zoneOffset(date: Date, zone: string): number {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    })
      .formatToParts(date)
      .map((part) => [part.type, Number(part.value)]),
  );
  const asUtc = Date.UTC(parts.year!, parts.month! - 1, parts.day!, parts.hour!, parts.minute!);
  return asUtc - Math.floor(date.getTime() / 60000) * 60000;
}

function sampleSlots(from: Date, days: number, zone: string): string[] {
  const times = [
    [9, 30],
    [11, 0],
    [13, 30],
    [15, 0],
    [16, 30],
    [18, 0],
  ] as const;
  const earliest = from.getTime() + 60 * 60 * 1000;
  const result: string[] = [];
  for (let offset = 0; offset < days; offset++) {
    const day = new Date(from.getTime() + offset * 86_400_000);
    const [year, month, date] = dayKey(day, zone).split("-").map(Number) as [number, number, number];
    const weekday = new Date(Date.UTC(year, month - 1, date)).getUTCDay();
    if (weekday === 0 || weekday === 6) continue;
    for (const [hour, minute] of times) {
      const guess = Date.UTC(year, month - 1, date, hour, minute);
      const start = guess - zoneOffset(new Date(guess), zone);
      // Skip a few slots so the sample looks like a real calendar.
      if ((date + hour) % 3 === 0) continue;
      if (start > earliest) result.push(new Date(start).toISOString());
    }
  }
  return result;
}

/* ---------- Formatting ---------- */

function dayKey(date: Date, zone: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

function dayLabel(date: Date, zone: string, now: Date): string {
  const key = dayKey(date, zone);
  if (key === dayKey(now, zone)) return "Today";
  if (key === dayKey(new Date(now.getTime() + 86_400_000), zone)) return "Tomorrow";
  return new Intl.DateTimeFormat(LOCALE, { timeZone: zone, weekday: "short", day: "numeric", month: "short" }).format(date);
}

function timeLabel(date: Date, zone: string): string {
  return new Intl.DateTimeFormat(LOCALE, { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: true }).format(date);
}

/** "Today at 3:30 pm" or "Mon 14 Dec at 10:00 am", in the visitor's zone. */
export function describeStart(start: string, zone: string): string {
  const date = new Date(start);
  return `${dayLabel(date, zone, new Date())} at ${timeLabel(date, zone)}`;
}

/* ---------- Public API ---------- */

export async function getAvailability(options: { timeZone?: string; daysAhead?: number } = {}): Promise<Availability> {
  const mode = bookingMode();
  if (mode === "link") return { mode, href: siteConfig.bookingHref };

  const timeZone = safeTimeZone(options.timeZone);
  const daysAhead = Math.min(Math.max(options.daysAhead ?? 7, 1), 14);
  const now = new Date();
  const until = new Date(now.getTime() + daysAhead * 86_400_000);
  const starts = mode === "live" ? await liveSlots(now, until, timeZone) : sampleSlots(now, daysAhead, timeZone);

  const byDay = new Map<string, AvailabilityDay>();
  for (const start of [...new Set(starts)].sort()) {
    const date = new Date(start);
    if (date <= now) continue;
    const key = dayKey(date, timeZone);
    let day = byDay.get(key);
    if (!day) {
      if (byDay.size >= MAX_DAYS) break;
      day = { date: key, label: dayLabel(date, timeZone, now), slots: [] };
      byDay.set(key, day);
    }
    if (day.slots.length < MAX_SLOTS_PER_DAY) day.slots.push({ start, time: timeLabel(date, timeZone) });
  }

  const days = [...byDay.values()];
  const first = days[0];
  const firstSlot: SlotOption | undefined = first?.slots[0];
  const next = first && firstSlot ? { ...firstSlot, day: first.label } : null;
  const instant = next !== null && new Date(next.start).getTime() - now.getTime() <= INSTANT_WINDOW_HOURS * 3_600_000;

  return { mode, timeZone, days, next, instant, instantWindowHours: INSTANT_WINDOW_HOURS };
}

export const bookingRequestSchema = z.object({
  start: z.iso.datetime({ offset: true }),
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email address.").max(200),
  timeZone: z.string().max(64).optional(),
  /** Honeypot: people never see this field, so it should stay empty. */
  website: z.string().max(0).optional(),
});

export type BookingRequest = z.infer<typeof bookingRequestSchema>;

export async function createBooking(request: BookingRequest): Promise<BookingResponse> {
  const mode = bookingMode();
  const timeZone = safeTimeZone(request.timeZone);
  const start = new Date(request.start);
  if (start.getTime() <= Date.now()) {
    return { ok: false, code: "taken", message: "That time has already passed. Please pick another." };
  }
  const when = describeStart(start.toISOString(), timeZone);

  if (mode === "link") {
    return { ok: false, code: "unavailable", message: "Booking here isn't switched on yet. Please use the booking page." };
  }
  if (mode === "sample") {
    return { ok: true, start: start.toISOString(), when, email: request.email, sample: true };
  }

  const response = await fetch(`${CAL_API}/bookings`, {
    method: "POST",
    headers: calHeaders("2026-02-25"),
    body: JSON.stringify({
      start: start.toISOString(),
      eventTypeId: EVENT_TYPE_ID,
      attendee: { name: request.name, email: request.email, timeZone },
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (response.ok) return { ok: true, start: start.toISOString(), when, email: request.email, sample: false };

  console.error("Cal.com booking failed", response.status, await response.text().catch(() => ""));
  if (response.status >= 400 && response.status < 500) {
    return { ok: false, code: "taken", message: "That time was just taken. Please pick another." };
  }
  return { ok: false, code: "unavailable", message: "The calendar didn't respond. Please try again in a moment." };
}
