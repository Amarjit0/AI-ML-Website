"use client";

import { useState } from "react";
import {
  Briefcase,
  Building2,
  Calculator,
  Pause,
  Play,
  ShoppingBag,
  Stethoscope,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { industries } from "@/lib/site-config";

type Industry = (typeof industries)[number];

const icons: Record<Industry, LucideIcon> = {
  "E-commerce and retail": ShoppingBag,
  "Professional services": Briefcase,
  "Real estate": Building2,
  "Healthcare clinics": Stethoscope,
  Logistics: Truck,
  "Finance and accounting": Calculator,
};

/**
 * A slow ticker of who we build for, in the place a logo strip usually sits.
 * The services follow straight after in the bento, so they aren't listed here too.
 */
export function ServicesMarquee() {
  const [paused, setPaused] = useState(false);

  // The second copy only makes the loop seamless, so it is hidden from assistive tech.
  const items = (copy: 0 | 1) =>
    industries.map((name) => {
      const Icon = icons[name];
      return (
        <li
          key={`${copy}-${name}`}
          aria-hidden={copy === 1 || undefined}
          className={cn(
            "flex min-h-11 shrink-0 items-center gap-3 px-8 text-h4 text-fg-3 md:px-10",
            copy === 1 && "motion-reduce:hidden",
          )}
        >
          <Icon aria-hidden="true" size={22} strokeWidth={1.5} />
          {name}
        </li>
      );
    });

  return (
    <section aria-label="Who we build for" className="border-y border-line-subtle py-10 md:py-14">
      <div className="container-page flex items-center justify-center gap-3">
        <p className="text-center text-body text-fg-3">Built for small and mid-sized teams in</p>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? "Play industries ticker" : "Pause industries ticker"}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-fg-3 transition-colors duration-150 hover:bg-wash hover:text-fg-1 motion-reduce:hidden"
        >
          {paused ? (
            <Play aria-hidden="true" size={14} strokeWidth={1.5} />
          ) : (
            <Pause aria-hidden="true" size={14} strokeWidth={1.5} />
          )}
        </button>
      </div>

      <div
        data-paused={paused ? "" : undefined}
        className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        {/* Two copies make the loop seamless; reduced motion shows one, wrapped. */}
        <ul className="marquee-track flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
          {items(0)}
          {items(1)}
        </ul>
      </div>
    </section>
  );
}
