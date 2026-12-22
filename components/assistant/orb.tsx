import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const ring =
  "bg-[conic-gradient(from_0deg,var(--glow-coral),var(--glow-violet),var(--glow-blue),var(--glow-violet),var(--glow-coral))]";

/** The assistant's mark: a softly glowing, turning sphere of the brand gradient. Spins faster while busy. */
export function Orb({ busy = false, className }: { busy?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ "--orb-speed": busy ? "1.4s" : "8s" } as CSSProperties}
      className={cn("relative isolate inline-block shrink-0 rounded-full", className)}
    >
      <span className={cn("absolute inset-0 scale-110 rounded-full opacity-60 blur-[6px] animate-orb", ring)} />
      <span className={cn("absolute inset-0 rounded-full animate-orb", ring)} />
      {/* Depth: a darker core and a specular highlight, like light on glass. */}
      <span className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_50%_60%,color-mix(in_oklab,var(--bg-0)_55%,transparent),transparent_70%)]" />
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_26%,color-mix(in_oklab,var(--text-1)_85%,transparent),transparent_42%)]" />
      <span className="absolute inset-0 rounded-full ring-1 ring-line-strong ring-inset" />
    </span>
  );
}
