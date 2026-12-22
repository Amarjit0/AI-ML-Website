import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow: string;
  /** First beat of the heading, in the heading colour. */
  title: string;
  /** Optional second beat, in a quieter grey. */
  titleRest?: string;
  sentence?: ReactNode;
  link?: { label: string; href: string };
  align?: "start" | "center";
  /** Sits opposite the text on wide screens, such as a button. */
  aside?: ReactNode;
  /** For a section's aria-labelledby. */
  headingId?: string;
  className?: string;
};

/** The shared rhythm: eyebrow, heading, one sentence, optional link. */
export function SectionHeading({
  eyebrow,
  title,
  titleRest,
  sentence,
  link,
  align = "start",
  aside,
  headingId,
  className,
}: Props) {
  const centered = align === "center";
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between",
        centered && "items-center text-center lg:flex-col lg:items-center",
        className,
      )}
    >
      <div className={cn("flex max-w-3xl flex-col gap-5", centered && "items-center")}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={headingId} className="text-h2">
          {title}
          {titleRest && (
            <>
              {" "}
              <span className="font-accent text-fg-3">{titleRest}</span>
            </>
          )}
        </h2>
        {sentence && <p className="text-lg">{sentence}</p>}
        {link && (
          <Link
            href={link.href}
            className="inline-flex min-h-11 items-center font-ui text-link transition-colors duration-150 hover:text-link-hover"
          >
            {link.label} <span aria-hidden="true">&nbsp;→</span>
          </Link>
        )}
      </div>
      {aside}
    </Reveal>
  );
}
