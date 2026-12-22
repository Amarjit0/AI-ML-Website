import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// The press-in on :active is a small physical cue, as on touch interfaces.
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-ui whitespace-nowrap transition-[color,background-color,border-color,scale] duration-200 ease-out-quart active:scale-[0.97]";

const variants = {
  primary: "ring-signal bg-inverse text-on-inverse",
  secondary: "border border-line-strong text-fg-1 hover:border-fg-3 hover:bg-wash",
};

const sizes = {
  md: "min-h-11 px-5 text-body",
  lg: "min-h-12 px-6 text-lg",
};

type Style = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: Style & ComponentProps<typeof Link>) {
  return <Link className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: Style & ComponentProps<"button">) {
  return (
    <button type={type} className={cn(base, variants[variant], sizes[size], className)} {...props} />
  );
}
