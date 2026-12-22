import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PlaceholderValue } from "@/components/ui/placeholder-value";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { engagements } from "@/lib/content/engagements";
import { trustPoints } from "@/lib/content/trust";
import { siteConfig } from "@/lib/site-config";

/** The four commitments shown under the plans, each with its one line of detail. */
const TRUST_COUNT = 4;

export function Engagements() {
  return (
    <section aria-labelledby="engagements-title" className="section-y-tight">
      <div className="container-page">
        <SectionHeading
          eyebrow="Ways to work"
          title="Start small."
          titleRest="Grow when it pays off."
          sentence="The first call is free and commits you to nothing."
          headingId="engagements-title"
        />
        <ul className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {engagements.map((item, index) => (
            <Reveal as="li" key={item.name} index={index} className="flex">
              <Card
                className={cn(
                  "group relative flex w-full flex-col gap-3 p-6 sm:gap-4 sm:p-8",
                  item.featured && "border-line-strong bg-card-hover",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] tracking-wide text-fg-3 uppercase">{item.steps}</p>
                  {item.featured && <Badge tone="accent">Start here</Badge>}
                </div>
                <h3 className="text-h3">
                  <Link
                    href={siteConfig.bookingHref}
                    className="outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
                  >
                    {item.name}
                  </Link>
                </h3>
                {/* TODO(content): starting prices live in lib/content/engagements.ts. */}
                <p className="flex flex-wrap items-baseline gap-x-2 text-fg-3">
                  <span className="text-h4 text-fg-1">
                    From <PlaceholderValue value={item.price} label="£ price" />
                  </span>
                  {item.priceUnit && <span className="text-sm">{item.priceUnit}</span>}
                </p>
                <p className="font-mono text-sm text-fg-3">{item.term}</p>
                <p>{item.text}</p>
                <span
                  aria-hidden="true"
                  className="mt-auto inline-flex items-center gap-2 pt-2 font-ui text-sm text-fg-1"
                >
                  {item.featured ? "Book an audit call" : "Talk to us"}
                  <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Card>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 sm:mt-14">
          <h3 className="font-mono text-[11px] tracking-wide text-fg-3 uppercase">Every project includes</h3>
          <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.slice(0, TRUST_COUNT).map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex flex-col gap-1.5 sm:gap-2">
                <p className="flex items-center gap-2.5 font-ui text-fg-1 sm:flex-col sm:items-start sm:gap-2">
                  <Icon aria-hidden="true" size={18} strokeWidth={1.5} className="shrink-0 text-fg-3" />
                  {title}
                </p>
                <p className="text-sm text-fg-3">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
