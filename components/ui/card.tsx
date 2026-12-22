"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/cn";

function trackPointer(event: PointerEvent<HTMLDivElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - bounds.top}px`);
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      onPointerMove={trackPointer}
      className={cn(
        "spotlight rounded-lg border border-line bg-card p-6 shadow-card transition-colors duration-200 ease-out-quart hover:border-line-strong hover:bg-card-hover",
        className,
      )}
      {...props}
    />
  );
}
