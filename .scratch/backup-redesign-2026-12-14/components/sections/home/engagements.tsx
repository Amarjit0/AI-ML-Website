import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { engagements } from "@/lib/content/engagements";
import { trustPoints } from "@/lib/content/trust";
import { siteConfig } from "@/lib/site-config";

/** The four commitments shown under the plans. */
const TRUST_COUNT = 4;

export function Engagements() {
  return (
    <section aria-labelledby="engagements-title" className="section-y-tight">
      <div className="container-page">
        <SectionHeading
          eyebrow="Ways to work"
          title="Start small."
          titleRest="Grow when it pays off."
          headingId="engagements-title"
        />
        <ul className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {engagements.map((item, index) => (
            <Reveal as="li" key={item.name} index={index} className="flex">
              <Card
                className={cn(
                  "group relative flex w-full flex-col gap-4 p-8",
                  item.featured && "border-line-strong bg-card-hover",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-h3">
                    <Link
                      href={siteConfig.bookingHref}
                      className="outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  {item.featured && <Badge tone="accent">Start here</Badge>}
                </div>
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

        <Reveal className="mt-10">
          <h3 className="sr-only">Every project includes</h3>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-fg-2">
            {trustPoints.slice(0, TRUST_COUNT).map(({ short, icon: Icon }) => (
              <li key={short} className="flex items-center gap-2">
                <Icon aria-hidden="true" size={16} strokeWidth={1.5} className="text-fg-3" />
                {short}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
