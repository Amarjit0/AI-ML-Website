import type { ReactNode } from "react";

/** Marks content that still needs a real value. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-sm border border-dashed border-line-strong px-1.5 py-0.5 box-decoration-clone">
      [{children}]
    </span>
  );
}
