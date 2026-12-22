import Link from "next/link";
import { ConsoleTilt } from "@/components/sections/home/console-tilt";
import { FiberField } from "@/components/sections/home/fiber-field";
import { OperationsConsole } from "@/components/mockups/operations-console";
import { ButtonLink } from "@/components/ui/button";
import { PlaceholderValue } from "@/components/ui/placeholder-value";
import { announcement, proofStats, siteConfig } from "@/lib/site-config";
import type { CSSProperties } from "react";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    // Pulled up under the transparent nav, so the light field runs behind it.
    <section className="relative isolate -mt-16 overflow-hidden pt-16">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[56rem] md:h-[60rem]">
        {/* CSS glow: shown on its own if WebGL is unavailable. */}
        <div className="absolute top-1/3 left-1/2 h-[30rem] w-[60rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-(image:--signal-gradient) opacity-15 blur-[120px]" />
        <FiberField />
        {/* A soft scrim keeps the copy readable over the brightest strands. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_38%_at_50%_34%,var(--bg-0)_35%,transparent)] opacity-85 md:bg-[radial-gradient(ellipse_38%_36%_at_50%_42%,var(--bg-0)_30%,transparent)]" />
      </div>

      <div className="container-page flex flex-col items-center pt-16 text-center md:pt-24 lg:pt-28">
        <Link
          href={announcement.href}
          style={delay(0)}
          className="animate-rise inline-flex min-h-11 items-center"
        >
          <span className="rounded-full border border-line-strong bg-canvas/60 px-3 py-1 text-sm font-ui text-fg-2 backdrop-blur-md transition-colors duration-200 hover:border-fg-3 hover:text-fg-1">
            <span className="text-fg-1">New</span> · Voice agents <span aria-hidden="true">→</span>
          </span>
        </Link>

        <h1 className="animate-rise-sharp mt-6 text-display">
          Less busywork.
          <br />
          More <span className="text-signal">business.</span>
        </h1>

        <p style={delay(120)} className="animate-rise mt-6 max-w-[560px] text-[1.25rem] leading-normal text-fg-2">
          We design and build AI agents, automations and custom software that take repetitive work
          off your team. Shipped in weeks, fully owned by you.
        </p>

        <div style={delay(200)} className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={siteConfig.bookingHref} size="lg">
            Book a free strategy call
          </ButtonLink>
          <ButtonLink href="/work" variant="secondary" size="lg" className="bg-canvas/40 backdrop-blur-md">
            See our work <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>

        {/* TODO(content): proof numbers. */}
        <p style={delay(280)} className="animate-rise mt-8 font-mono text-sm leading-7 text-fg-3">
          <PlaceholderValue value={proofStats.systemsShipped} /> systems shipped ·{" "}
          <PlaceholderValue value={proofStats.hoursSavedMonthly} /> hours saved for clients every
          month · <PlaceholderValue value={proofStats.weeksToLaunch} /> weeks average to launch
        </p>
      </div>

      <div style={delay(360)} className="animate-rise container-page mt-16 pb-12 md:mt-20 lg:pb-20">
        <ConsoleTilt>
          <OperationsConsole />
        </ConsoleTilt>
      </div>
    </section>
  );
}
