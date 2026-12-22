import { Calculator, Database, Mail, MessageSquare, ShoppingCart, Users, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";

// Generic app categories, deliberately not real brands.
const apps: Array<{ icon: LucideIcon; x: number; y: number }> = [
  { icon: Mail, x: 12, y: 20 },
  { icon: ShoppingCart, x: 12, y: 80 },
  { icon: Users, x: 50, y: 8 },
  { icon: Calculator, x: 88, y: 20 },
  { icon: MessageSquare, x: 88, y: 80 },
  { icon: Database, x: 50, y: 92 },
];

export function IntegrationsVignette() {
  return (
    <div className="relative aspect-[2/1] w-full max-w-sm">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
        {apps.map((app, index) => (
          <g key={index} fill="none">
            <line x1={app.x} y1={app.y} x2={50} y2={50} className="stroke-line-strong" vectorEffect="non-scaling-stroke" />
            <line
              x1={app.x}
              y1={app.y}
              x2={50}
              y2={50}
              pathLength={100}
              className="animate-travel stroke-accent"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ "--travel-delay": `${index * 400}ms` } as CSSProperties}
            />
          </g>
        ))}
      </svg>
      {apps.map(({ icon: Icon, x, y }, index) => (
        <span
          key={index}
          style={{ left: `${x}%`, top: `${y}%` }}
          className="absolute flex size-9 -translate-1/2 items-center justify-center rounded-lg border border-line-strong bg-card text-fg-2 shadow-card"
        >
          <Icon size={16} strokeWidth={1.5} />
        </span>
      ))}
      <span className="absolute top-1/2 left-1/2 flex size-12 -translate-1/2 items-center justify-center rounded-xl bg-inverse shadow-card">
        <span className="size-4 rounded-full border-[3px] border-on-inverse" />
      </span>
    </div>
  );
}
