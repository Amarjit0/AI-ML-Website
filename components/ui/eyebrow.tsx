import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-eyebrow text-fg-3 uppercase">{children}</p>;
}
