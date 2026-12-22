import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const bars = [42, 58, 50, 72, 64, 88, 76];

export function DashboardVignette() {
  return (
    <div className="w-full max-w-60 rounded-lg border border-line bg-card p-3">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[10px] text-fg-3 uppercase">Deliveries this week</span>
        <span className="font-mono text-[10px] text-success">↑ 12%</span>
      </div>
      <p className="mt-1 font-mono text-h4 text-fg-1">1,284</p>
      <div className="mt-3 flex h-16 items-end gap-1.5">
        {bars.map((height, index) => (
          <span
            key={index}
            style={{ height: `${height}%`, "--bar-delay": `${index * 140}ms` } as CSSProperties}
            className={cn("animate-bar flex-1 rounded-t-sm", index === bars.length - 2 ? "bg-accent" : "bg-line-strong")}
          />
        ))}
      </div>
    </div>
  );
}
