import type { CSSProperties } from "react";

const nodes = [
  { label: "Web form", x: 8, y: 50 },
  { label: "Check", x: 38, y: 50 },
  { label: "CRM", x: 70, y: 22 },
  { label: "Email", x: 70, y: 78 },
];

const paths = [
  { d: "M 20 50 L 34 50", delay: 0 },
  { d: "M 46 50 C 54 50, 56 22, 64 22", delay: 900 },
  { d: "M 46 50 C 54 50, 56 78, 64 78", delay: 1100 },
];

export function WorkflowVignette() {
  return (
    <div className="relative aspect-[2/1] w-full max-w-sm">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
        {paths.map((path) => (
          <g key={path.d} fill="none" vectorEffect="non-scaling-stroke">
            <path d={path.d} className="stroke-line-strong" strokeWidth={1} vectorEffect="non-scaling-stroke" />
            <path
              d={path.d}
              pathLength={100}
              className="animate-travel stroke-accent"
              strokeWidth={2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ "--travel-delay": `${path.delay}ms` } as CSSProperties}
            />
          </g>
        ))}
      </svg>
      {nodes.map((node) => (
        <span
          key={node.label}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          className="absolute -translate-1/2 rounded-md border border-line-strong bg-card px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-fg-2 shadow-card"
        >
          {node.label}
        </span>
      ))}
    </div>
  );
}
