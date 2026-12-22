"use client";

import { ArrowRight, CalendarClock, Check, LoaderCircle, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { LiveDot } from "@/components/mockups/window";
import { SampleChip } from "@/components/ui/badge";
import type { Availability, BookingResponse } from "@/lib/assistant/types";
import { cn } from "@/lib/cn";

export type Booked = Extract<BookingResponse, { ok: true }>;

type Props = {
  availability: Availability;
  booked?: Booked;
  onBooked: (booking: Booked) => void;
  onAvailability: (availability: Availability) => void;
  onNavigate?: () => void;
};

const field =
  "h-11 w-full rounded-md border border-line-strong bg-field px-3 text-body text-fg-1 placeholder:text-fg-3 transition-colors duration-150 hover:border-fg-4";

/** Free call times from the calendar, with an in-chat booking form. */
export function BookingCard({ availability, booked, onBooked, onAvailability, onNavigate }: Props) {
  const id = useId();
  const live = availability.mode !== "link" ? availability : null;
  const [dayIndex, setDayIndex] = useState(0);
  const [start, setStart] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "refreshing">("idle");
  const [error, setError] = useState<{ message: string; taken: boolean } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Bring the details form into view when a time is picked.
  useEffect(() => {
    if (start) formRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [start]);

  if (availability.mode === "link") {
    const external = /^https?:/.test(availability.href);
    return (
      <div className="mt-3 rounded-lg border border-line-strong bg-card p-4 animate-bubble-in">
        <p className="text-sm text-fg-2">Pick a time that suits you on our booking page.</p>
        <Link
          href={availability.href}
          onClick={onNavigate}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-inverse px-5 font-ui text-on-inverse transition-[scale] duration-200 active:scale-[0.97]"
        >
          {availability.href === "/contact" ? "Go to the contact page" : "Open the booking page"}
          <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
        </Link>
      </div>
    );
  }

  if (booked) {
    return (
      <div role="status" className="mt-3 flex items-start gap-3 rounded-lg border border-line-strong bg-card p-4 animate-bubble-in">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={100} className="animate-draw [animation-delay:100ms]" />
          </svg>
        </span>
        <div className="min-w-0 text-sm">
          <p className="font-ui text-body text-fg-1">You&apos;re booked.</p>
          <p className="mt-0.5 text-fg-2">{booked.when}</p>
          <p className="mt-1 text-fg-3">
            {booked.sample
              ? "Sample booking: nothing was sent. Connect Cal.com to take real bookings."
              : `A calendar invite is on its way to ${booked.email}.`}
          </p>
        </div>
      </div>
    );
  }

  const days = live?.days ?? [];
  const day = days[Math.min(dayIndex, days.length - 1)];
  const chosen = day?.slots.find((slot) => slot.start === start);

  async function refresh() {
    setState("refreshing");
    try {
      const response = await fetch(`/api/booking?tz=${encodeURIComponent(live?.timeZone ?? "UTC")}`);
      if (response.ok) {
        onAvailability((await response.json()) as Availability);
        setStart(null);
        setDayIndex(0);
        setError(null);
      }
    } finally {
      setState("idle");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!chosen || state !== "idle") return;
    const form = new FormData(event.currentTarget);
    setState("sending");
    setError(null);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          start: chosen.start,
          name: form.get("name"),
          email: form.get("email"),
          website: form.get("website") || undefined,
          timeZone: live?.timeZone,
        }),
      });
      const result = (await response.json()) as BookingResponse;
      if (result.ok) onBooked(result);
      else setError({ message: result.message, taken: result.code === "taken" });
    } catch {
      setError({ message: "We couldn't reach the calendar. Please try again.", taken: false });
    } finally {
      setState("idle");
    }
  }

  return (
    <div className="mt-3 overflow-hidden rounded-lg border border-line-strong bg-card animate-bubble-in">
      <div className="border-b border-line px-4 pt-4 pb-3">
        <div className="flex items-center justify-between gap-2">
          {live?.instant ? (
            <p className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-success uppercase">
              <LiveDot /> Instant booking available
            </p>
          ) : (
            <p className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-fg-3 uppercase">
              <CalendarClock aria-hidden="true" size={13} strokeWidth={1.5} /> Next available
            </p>
          )}
          {live?.mode === "sample" && <SampleChip />}
        </div>
        {live?.next ? (
          <p className="mt-2 font-ui text-lg text-fg-1">
            {live.next.day}, {live.next.time}
          </p>
        ) : (
          <p className="mt-2 text-sm text-fg-2">No free times in the coming days.</p>
        )}
        <p className="mt-0.5 text-sm text-fg-3">Free 30-minute call · times in {live?.timeZone.replace(/_/g, " ")}</p>
      </div>

      {days.length > 0 && day ? (
        <>
          <div role="group" aria-label="Day" className="flex gap-1.5 overflow-x-auto px-4 pt-3 [mask-image:linear-gradient(to_right,black_85%,transparent)] [scrollbar-width:none]">
            {days.map((item, index) => (
              <button
                key={item.date}
                type="button"
                aria-pressed={index === dayIndex}
                onClick={() => {
                  setDayIndex(index);
                  setStart(null);
                }}
                className={cn(
                  "h-9 shrink-0 rounded-full border px-3 text-sm whitespace-nowrap transition-colors duration-150",
                  index === dayIndex ? "border-transparent bg-inverse text-on-inverse" : "border-line text-fg-2 hover:border-line-strong hover:text-fg-1",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div role="group" aria-label={`Times on ${day.label}`} className="grid grid-cols-3 gap-1.5 p-4">
            {day.slots.map((slot) => (
              <button
                key={slot.start}
                type="button"
                aria-pressed={slot.start === start}
                onClick={() => setStart(slot.start)}
                className={cn(
                  "h-10 rounded-md border font-mono text-[13px] transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.96]",
                  slot.start === start
                    ? "border-accent bg-accent-tint text-fg-1"
                    : "border-line text-fg-2 hover:border-line-strong hover:text-fg-1",
                )}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </>
      ) : (
        <p className="p-4 text-sm text-fg-2">
          You can still reach the team through{" "}
          <Link href="/contact" onClick={onNavigate} className="text-link underline underline-offset-4">
            the contact page
          </Link>
          .
        </p>
      )}

      {chosen && day && (
        <form ref={formRef} onSubmit={submit} className="space-y-2.5 border-t border-line p-4 animate-bubble-in">
          <p className="text-sm text-fg-2">
            Confirm <span className="text-fg-1">{day.label}, {chosen.time}</span>
          </p>
          <label htmlFor={`${id}-name`} className="sr-only">Your name</label>
          <input id={`${id}-name`} name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
          <label htmlFor={`${id}-email`} className="sr-only">Work email</label>
          <input id={`${id}-email`} name="email" type="email" required maxLength={200} autoComplete="email" placeholder="Work email" className={field} />
          {/* Honeypot for bots; hidden from people and assistive tech. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />
          <button
            type="submit"
            disabled={state !== "idle"}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-inverse font-ui text-on-inverse transition-[opacity,scale] duration-200 active:scale-[0.97] disabled:opacity-60"
          >
            {state === "sending" ? (
              <>
                <LoaderCircle aria-hidden="true" size={16} className="animate-spin motion-reduce:animate-none" /> Booking…
              </>
            ) : (
              <>
                <Check aria-hidden="true" size={16} strokeWidth={1.75} /> Confirm booking
              </>
            )}
          </button>
          {error ? (
            <div role="alert" className="flex items-center justify-between gap-3 text-sm text-warning">
              <span>{error.message}</span>
              {error.taken && (
                <button type="button" onClick={refresh} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-fg-1">
                  <RotateCcw aria-hidden="true" size={14} className={cn(state === "refreshing" && "animate-spin")} /> New times
                </button>
              )}
            </div>
          ) : (
            <p className="text-center text-[11px] text-fg-3">We&apos;ll email you a calendar invite.</p>
          )}
        </form>
      )}
    </div>
  );
}
