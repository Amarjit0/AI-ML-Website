/* Shapes shared by the assistant's API routes and its chat panel. */

export type SlotOption = {
  /** ISO 8601 start time, in UTC. */
  start: string;
  /** Time of day in the visitor's time zone, such as "3:30 pm". */
  time: string;
};

export type AvailabilityDay = {
  /** yyyy-mm-dd in the visitor's time zone. */
  date: string;
  /** "Today", "Tomorrow" or "Mon 14 Dec". */
  label: string;
  slots: SlotOption[];
};

export type Availability =
  | {
      /** live: from the calendar. sample: made-up times for local development. */
      mode: "live" | "sample";
      timeZone: string;
      days: AvailabilityDay[];
      next: (SlotOption & { day: string }) | null;
      /** True when the next free slot starts within the instant-booking window. */
      instant: boolean;
      instantWindowHours: number;
    }
  | {
      /** No calendar connected: the visitor gets a link to the booking page. */
      mode: "link";
      href: string;
    };

export type AssistantEvent =
  | { type: "text"; text: string }
  | { type: "availability"; availability: Availability }
  | { type: "error"; message: string }
  | { type: "done" };

export type ChatTurn = { role: "user" | "assistant"; content: string };

export type BookingResponse =
  | { ok: true; start: string; when: string; email: string; sample: boolean }
  | { ok: false; code: "invalid" | "limited" | "taken" | "unavailable"; message: string };
