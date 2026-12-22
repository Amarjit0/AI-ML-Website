"use client";

import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { services } from "@/lib/site-config";

/** A slow ticker of what we build, in the place a logo strip usually sits. */
export function ServicesMarquee() {
  const [paused, setPaused] = useState(false);

  // The second copy only makes the loop seamless, so it is hidden from assistive tech.
  const items = (copy: 0 | 1) =>
    services.map(({ slug, name, icon: Icon }) => (
      <li
        key={`${copy}-${slug}`}
        aria-hidden={copy === 1 || undefined}
        className={copy === 1 ? "shrink-0 motion-reduce:hidden" : "shrink-0"}
      >
        <Link
          href={`/services#${slug}`}
          tabIndex={copy === 0 ? undefined : -1}
          className="flex min-h-11 items-center gap-3 px-8 text-h4 text-fg-3 transition-colors duration-200 hover:text-fg-1 md:px-10"
        >
          <Icon aria-hidden="true" size={22} strokeWidth={1.5} />
          {name}
        </Link>
      </li>
    ));

  return (
    <section aria-label="What we build" className="border-y border-line-subtle py-10 md:py-14">
      <div className="container-page flex items-center justify-center gap-3">
        <p className="text-center text-body text-fg-3">
          Software for teams that would rather grow than do admin
        </p>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? "Play services ticker" : "Pause services ticker"}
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
