import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  neutral: "border-line bg-wash text-fg-2",
  accent: "border-transparent bg-accent-tint text-fg-1",
};

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-sm font-ui",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

/** Required on anything built from invented sample content. */
export function SampleChip() {
  return (
    <span className="inline-flex rounded-full border border-dashed border-line-strong px-2.5 py-0.5 font-mono text-eyebrow text-fg-3 uppercase">
      Sample
    </span>
  );
}
