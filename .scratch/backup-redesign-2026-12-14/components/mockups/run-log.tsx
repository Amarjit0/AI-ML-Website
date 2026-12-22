"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Line = { id: number; ok: boolean; text: string };

const SCRIPT: Array<Omit<Line, "id">> = [
  { ok: true, text: "Parsed 42 invoices from inbox" },
  { ok: true, text: "Matched 39 to purchase orders" },
  { ok: false, text: "3 flagged for human review" },
  { ok: true, text: "Synced to accounting system" },
  { ok: true, text: "Qualified 12 new leads from web form" },
  { ok: true, text: "Booked 4 discovery calls" },
  { ok: true, text: "Routed 31 support tickets" },
  { ok: false, text: "1 refund over limit sent for approval" },
  { ok: true, text: "Drafted weekly report for review" },
];

const INTERVAL_MS = 1200;
const VISIBLE_LINES = 7;
const FIRST_TIME_S = 9 * 3600 + 41 * 60;

function timestamp(id: number) {
  const total = FIRST_TIME_S + id * 7;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}`;
}

const lineAt = (id: number): Line => ({ id, ...SCRIPT[id % SCRIPT.length]! });
const initialLines = Array.from({ length: 4 }, (_, id) => lineAt(id));

/** Streams a new line every 1.2s while on screen. Reduced motion keeps the first lines still. */
export function RunLog() {
  const [lines, setLines] = useState(initialLines);
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry?.isIntersecting) return;
      timer = window.setInterval(() => {
        setLines((current) => {
          const next = lineAt((current.at(-1)?.id ?? -1) + 1);
          return [...current, next].slice(-VISIBLE_LINES);
        });
      }, INTERVAL_MS);
    });
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <ol ref={ref} className="flex h-full flex-col justify-end gap-2.5 font-mono text-[12px] leading-5">
      {lines.map((line, index) => (
        <li
          key={line.id}
          className={cn("flex gap-3", index >= initialLines.length && "animate-log-in")}
        >
          <span className="shrink-0 text-fg-3">{timestamp(line.id)}</span>
          <span className={cn("shrink-0", line.ok ? "text-success" : "text-warning")}>{line.ok ? "✓" : "!"}</span>
          <span className={cn("truncate", line.ok ? "text-fg-2" : "text-fg-1")}>{line.text}</span>
        </li>
      ))}
    </ol>
  );
}
