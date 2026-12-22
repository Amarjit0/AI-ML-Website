import { Check, Clock } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { MarblePanel } from "@/components/ui/marble-panel";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

/*
 * Before and after, task by task. Deliberately no figures: the numbers go here
 * only once a real client has them.
 */
const rows = [
  {
    task: "Orders",
    today: "Re-typed from emails, one by one.",
    withUs: "Entered as they arrive. Anything odd waits for a person.",
  },
  {
    task: "Enquiries",
    today: "Evening messages wait until someone is back at a desk.",
    withUs: "Answered in minutes, day or night, and booked into your calendar.",
  },
  {
    task: "Reporting",
    today: "The Monday report rebuilt by hand from five spreadsheets.",
    withUs: "One live screen that is always up to date.",
  },
  {
    task: "Customer records",
    today: "The same details typed into three different systems.",
    withUs: "Entered once and kept in sync everywhere.",
  },
  {
    task: "Checks",
    today: "Mistakes found when a customer complains.",
    withUs: "Every record checked the same way, with problems flagged first.",
  },
] as const;

const columns = "md:grid-cols-[9rem_1fr_1fr] lg:grid-cols-[11rem_1fr_1fr]";

export function Comparison() {
  return (
    <MarblePanel aria-labelledby="comparison-title" className="relative overflow-hidden">
      {/* Dashed guides just outside the content edges. */}
      <div aria-hidden="true" className="container-page pointer-events-none absolute inset-0">
        <div className="-mx-4 hidden h-full border-x border-dashed border-sand md:block lg:-mx-10" />
      </div>

      <div className="container-page section-y-tight relative">
        <SectionHeading
          eyebrow="What changes"
          title="Same work."
          titleRest="Off your team's plate."
          headingId="comparison-title"
          aside={<ButtonLink href={siteConfig.bookingHref}>Book a call</ButtonLink>}
        />

        <Reveal className="mt-12">
          <GlowCard glow="warm" className="px-5 py-2 md:px-10 md:py-6">
            <div
              aria-hidden="true"
              className={`hidden gap-8 border-b border-line py-4 font-mono text-[11px] tracking-wide uppercase md:grid ${columns}`}
            >
              <span className="text-fg-3">Task</span>
              <span className="text-fg-3">Today</span>
              <span className="flex items-center gap-2 text-fg-1">
                <span className="size-1.5 rounded-full bg-success" />
                With us
              </span>
            </div>
            <ul>
              {rows.map((row, index) => (
                <Reveal
                  as="li"
                  key={row.task}
                  index={index + 1}
                  className={`grid grid-cols-1 gap-1.5 border-b border-line py-4 last:border-0 md:gap-8 md:py-6 ${columns}`}
                >
                  <h3 className="font-mono text-[11px] tracking-wide text-fg-3 uppercase md:pt-1">{row.task}</h3>
                  <p className="flex gap-3 text-fg-3">
                    <Clock aria-hidden="true" size={16} strokeWidth={1.5} className="mt-1 shrink-0" />
                    <span>
                      <span className="sr-only">Today: </span>
                      {row.today}
                    </span>
                  </p>
                  <p className="flex gap-3 text-fg-1">
                    <Check aria-hidden="true" size={16} strokeWidth={2} className="mt-1 shrink-0 text-success" />
                    <span>
                      <span className="sr-only">With us: </span>
                      {row.withUs}
                    </span>
                  </p>
                </Reveal>
              ))}
            </ul>
          </GlowCard>
        </Reveal>
      </div>
    </MarblePanel>
  );
}
