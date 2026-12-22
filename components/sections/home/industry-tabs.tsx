"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export type IndustryTab = {
  name: string;
  intro: string;
  useCases: [string, string, string];
  caseStudy: { href: string; title: string; sample: boolean };
};

/** ARIA tabs: arrow keys move between industries, Home and End jump to the ends. */
export function IndustryTabs({ tabs }: { tabs: IndustryTab[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: KeyboardEvent) {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? active === last ? 0 : active + 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? active === 0 ? last : active - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  const current = tabs[active]!;

  return (
    <div className="mt-16 grid grid-cols-1 gap-3 lg:grid-cols-[22rem_1fr]">
      <div
        role="tablist"
        aria-label="Industries"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:p-0"
      >
        {tabs.map((tab, index) => {
          const selected = index === active;
          return (
            <button
              key={tab.name}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`${id}-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                "flex min-h-12 shrink-0 items-center justify-between gap-4 rounded-[20px] border px-5 text-left font-ui transition-[background-color,border-color,color] duration-200 ease-out-quart",
                selected
                  ? "border-sand bg-card text-fg-1 shadow-card"
                  : "border-sand/60 text-fg-3 hover:border-sand hover:text-fg-1",
              )}
            >
              {tab.name}
              <span
                aria-hidden="true"
                className={cn("hidden size-1.5 rounded-full bg-accent transition-opacity lg:block", !selected && "opacity-0")}
              />
            </button>
          );
        })}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
        className="relative isolate overflow-hidden rounded-[20px] border border-sand bg-card p-8 shadow-card md:p-12"
      >
        {/* Sand cell grid, as decoration. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(var(--sand-line)_1px,transparent_1px),linear-gradient(90deg,var(--sand-line)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 [mask-image:linear-gradient(to_left,black,transparent_60%)]"
        />
        <div key={active} className="animate-rise flex flex-col gap-8">
          <h3 className="text-h3">{current.name}</h3>
          <p className="text-lg">{current.intro}</p>
          <ul className="grid gap-4">
            {current.useCases.map((useCase) => (
              <li key={useCase} className="flex gap-3 text-lg text-fg-1">
                <Check aria-hidden="true" size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-link" />
                {useCase}
              </li>
            ))}
          </ul>
          <Link
            href={current.caseStudy.href}
            className="inline-flex min-h-11 w-fit items-center gap-2 font-ui text-link transition-colors duration-150 hover:text-link-hover"
          >
            Related: {current.caseStudy.title}
            {current.caseStudy.sample && <span className="font-mono text-[11px] text-fg-3 uppercase">(sample)</span>}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
