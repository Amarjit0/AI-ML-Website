import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A generic app window, the frame for every coded product UI. */
export function MockWindow({
  title,
  status,
  className,
  children,
  ...props
}: ComponentProps<"div"> & { title?: ReactNode; status?: ReactNode }) {
  return (
    <div
      className={cn(
        "surface-dark overflow-hidden rounded-xl border border-line-strong bg-raised shadow-card",
        className,
      )}
      {...props}
    >
      {title && (
        <div className="flex h-10 items-center gap-3 border-b border-line px-4">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-wash" />
            <span className="size-2.5 rounded-full bg-wash" />
            <span className="size-2.5 rounded-full bg-wash" />
          </span>
          <span className="truncate text-sm font-ui text-fg-2">{title}</span>
          {status && <span className="ml-auto">{status}</span>}
        </div>
      )}
      {children}
    </div>
  );
}

export function LiveDot({ tone = "success" }: { tone?: "success" | "warning" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-1.5 shrink-0 rounded-full animate-pulse-dot",
        tone === "success" ? "bg-success text-success" : "bg-warning text-warning",
      )}
    />
  );
}

export function MonoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("font-mono text-[11px] tracking-wide text-fg-3 uppercase", className)}>{children}</span>;
}
