import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Light inset panel. Everything inside switches to the marble colour roles. */
export function MarblePanel({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn("surface-marble mx-3 rounded-xl md:mx-4 md:rounded-2xl", className)}
      {...props}
    />
  );
}
