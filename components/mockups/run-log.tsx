"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** `took` is how long the run took, shown so the log reads as work finishing. */
type Line = { id: number; ok: boolean; text: string; took?: string };

const SCRIPT: Array<Omit<Line, "id">> = [
  { ok: true, text: "Entered 18 emailed orders", took: "41s" },
  { ok: false, text: "2 orders held for a person to check" },
  { ok: true, text: "Qualified 5 new leads from web form", took: "33s" },
  { ok: true, text: "Booked 2 calls into sales calendar", took: "12s" },
  { ok: true, text: "Answered 9 delivery questions", took: "24s" },
  { ok: true, text: "Routed 31 support tickets", took: "52s" },
  { ok: false, text: "1 refund over limit sent for approval" },
  { ok: true, text: "Weekly report drafted for review", took: "1m 40s" },
  { ok: true, text: "Stock levels synced to shop", took: "8s" },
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
          {line.took && <span className="ml-auto shrink-0 pl-2 text-fg-3">{line.took}</span>}
        </li>
      ))}
    </ol>
  );
}
