import type { CSSProperties } from "react";
import { LiveDot } from "@/components/mockups/window";

const BAR_COUNT = 36;
// Fixed pseudo-random delays, so server and client render the same.
const bars = Array.from({ length: BAR_COUNT }, (_, i) => ((i * 37) % 11) * 90);

export function VoiceVignette() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-fg-3">
          <LiveDot /> 00:42
        </span>
        <div className="flex h-8 flex-1 items-center gap-[3px]">
          {bars.map((delay, index) => (
            <span
              key={index}
              style={{ "--bar-delay": `${delay}ms` } as CSSProperties}
              className="animate-wave h-full flex-1 rounded-full bg-accent"
            />
          ))}
        </div>
      </div>
      <div className="space-y-1.5 text-[12px] leading-snug">
        <p className="step-1"><span className="font-mono text-fg-3">Caller </span>Any viewings on Saturday?</p>
        <p className="step-2 text-fg-1"><span className="font-mono text-fg-3">Agent </span>Yes, 11:00 or 14:30. Which suits you?</p>
        <p className="step-3 font-mono text-[11px] text-success">✓ Viewing booked · added to calendar</p>
      </div>
    </div>
  );
}
