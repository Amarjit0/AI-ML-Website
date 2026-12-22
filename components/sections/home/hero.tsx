import { ConsoleTilt } from "@/components/sections/home/console-tilt";
import { FiberField } from "@/components/sections/home/fiber-field";
import { OperationsConsole } from "@/components/mockups/operations-console";
import { ButtonLink } from "@/components/ui/button";
import { Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { CSSProperties } from "react";

/* Promises we can keep from the first project. Proof numbers join them only once they are real. */
const commitments = ["See a prototype before you commit", "Fixed price, agreed up front", "You own the code"];

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

/* The headline arrives a word at a time, timed to land as the light settles. */
const WORD_START = 250;
const WORD_STEP = 110;
const firstLine = ["Less", "busywork."];

export function Hero() {
  const afterWords = WORD_START + WORD_STEP * 4;
  return (
    // Pulled up under the transparent nav, so the light field runs behind it.
    <section className="relative isolate -mt-16 overflow-hidden pt-16">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[58rem] md:h-[64rem]">
        {/* CSS glow: shown on its own if WebGL is unavailable. */}
        <div className="absolute top-1/3 left-1/2 h-[30rem] w-[60rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-(image:--signal-gradient) opacity-15 blur-[120px]" />
        <FiberField />
        {/* A soft scrim keeps the copy readable over the brightest strands. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_36%_at_50%_34%,var(--bg-0)_30%,transparent)] opacity-80 md:bg-[radial-gradient(ellipse_36%_32%_at_50%_40%,var(--bg-0)_25%,transparent)]" />
      </div>

      <div className="container-page flex flex-col items-center pt-14 text-center md:pt-20 lg:pt-24">
        {/* Says who we are and who for, before the headline does the selling. */}
        <p
          style={delay(0)}
          className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-canvas/60 py-1.5 pr-4 pl-3 text-sm font-ui text-fg-2 backdrop-blur-md"
        >
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" />
            <span className="relative size-2 rounded-full bg-success" />
          </span>
          The AI operations team for growing businesses
        </p>

        <h1 className="mt-7 text-hero" aria-label="Less busywork. More business.">
          <span aria-hidden="true">
            {firstLine.map((word, i) => (
              <span key={word} style={delay(WORD_START + WORD_STEP * i)} className="animate-word">
                {word}
                {" "}
              </span>
            ))}
            <br />
            <span style={delay(WORD_START + WORD_STEP * 2)} className="animate-word">
              More{" "}
            </span>
            <span style={delay(WORD_START + WORD_STEP * 3)} className="animate-word">
              <span className="font-accent text-signal-sheen">business.</span>
            </span>
          </span>
        </h1>

        <p
          style={delay(afterWords)}
          className="animate-rise mt-7 max-w-[600px] text-[1.25rem] leading-normal text-fg-2"
        >
          We find the task eating your team&apos;s week and build the AI and software that does it
          for them. Live in weeks, not months.
        </p>

        <div style={delay(afterWords + 80)} className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={siteConfig.bookingHref} size="lg">
            Book a free strategy call
          </ButtonLink>
          <ButtonLink href="#process" variant="secondary" size="lg" className="bg-canvas/40 backdrop-blur-md">
            See how it works <span aria-hidden="true">→</span>
          </ButtonLink>
        </div>

        <ul
          style={delay(afterWords + 160)}
          aria-label="Every project"
          className="animate-rise mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2 text-[0.9375rem] font-ui text-fg-2"
        >
          {commitments.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check aria-hidden="true" size={15} strokeWidth={2.25} className="text-success" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div style={delay(afterWords + 260)} className="animate-rise container-page mt-16 pb-12 md:mt-20 lg:pb-20">
        <ConsoleTilt>
          <OperationsConsole />
        </ConsoleTilt>
      </div>
    </section>
  );
}
