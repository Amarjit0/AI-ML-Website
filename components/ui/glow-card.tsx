import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Dark card with a soft glow and fine hairlines, made to sit on a light marble panel. */
export function GlowCard({
  className,
  glow,
  children,
}: {
  className?: string;
  glow: "warm" | "cool";
  children: ReactNode;
}) {
  return (
    <div className={cn("surface-dark relative isolate overflow-hidden rounded-xl border border-line", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className={cn(
            "absolute size-[36rem] rounded-full opacity-25 blur-[110px]",
            glow === "warm" ? "-right-40 -bottom-60 bg-glow-coral" : "-top-60 -left-40 bg-glow-blue",
          )}
        />
        <div className="absolute -right-20 -bottom-40 size-[28rem] rounded-full bg-glow-violet opacity-20 blur-[110px]" />
        <div className="absolute inset-0 hairlines [mask-image:linear-gradient(120deg,transparent_30%,black)]" />
      </div>
      {children}
    </div>
  );
}
