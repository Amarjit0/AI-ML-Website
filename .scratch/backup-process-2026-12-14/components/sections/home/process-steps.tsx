"use client";

import { motion, useScroll, type MotionStyle } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { processSteps as steps } from "@/lib/content/process";

/** Numbered steps with a line that fills as the section scrolls past. */
export function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });

  return (
    <div ref={ref} className="relative mt-12 lg:mt-14">
      {/* Vertical on mobile, horizontal under the step boxes on desktop. */}
      <div
        aria-hidden="true"
        className="absolute top-6 bottom-6 left-[1.375rem] w-px bg-line lg:top-[5.25rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
      >
        <motion.div
          style={{ "--p": scrollYProgress } as MotionStyle}
          className="size-full origin-top scale-y-(--p) bg-(image:--signal-gradient) motion-reduce:[--p:1]! lg:origin-left lg:scale-x-(--p) lg:scale-y-100"
        />
      </div>

      <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const number = String(index + 1).padStart(2, "0");
          return (
            <li key={step.name} data-reveal="" style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties} className="relative pl-16 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 flex size-11 items-center justify-center rounded-full border border-line-strong bg-canvas font-mono text-sm text-fg-1 lg:hidden"
              >
                {number}
              </span>

              <div className="relative flex min-h-14 items-center gap-3 rounded-lg border border-line bg-card px-4 shadow-card">
                <Icon aria-hidden="true" size={18} strokeWidth={1.5} className="text-fg-2" />
                <h3 className="font-ui text-body text-fg-1">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.name}
                </h3>
                <span className="ml-auto rounded-full border border-line px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-fg-3">
                  {step.duration}
                </span>
                {index < steps.length - 1 && (
                  <span aria-hidden="true" className="absolute top-1/2 -right-3 hidden -translate-y-1/2 translate-x-1/2 text-fg-4 lg:block">
                    →
                  </span>
                )}
              </div>

              <span aria-hidden="true" className="mt-[1.375rem] ml-5 hidden size-2.5 rounded-full border border-line-strong bg-canvas ring-4 ring-canvas lg:block" />

              <p className="mt-4 text-body lg:mt-6 lg:pr-4">{step.description}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
