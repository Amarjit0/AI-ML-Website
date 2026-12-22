import type { CSSProperties, HTMLAttributes } from "react";

const STAGGER_MS = 70;

type Props = HTMLAttributes<HTMLElement> & {
  /** Position in a group, for the stagger. */
  index?: number;
  /** Render as a list item, so the reveal can sit directly inside a list. */
  as?: "div" | "li";
};

/** Fades, lifts and un-blurs its content once, when it scrolls into view. */
export function Reveal({ index = 0, as = "div", style, ...props }: Props) {
  const shared = {
    "data-reveal": "",
    style: { "--reveal-delay": `${index * STAGGER_MS}ms`, ...style } as CSSProperties,
    ...props,
  };
  return as === "li" ? <li {...shared} /> : <div {...shared} />;
}
