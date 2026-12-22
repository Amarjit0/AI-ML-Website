import { ArrowRight, Check, TriangleAlert } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { MonoLabel } from "@/components/mockups/window";
import { SampleChip } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { MarblePanel } from "@/components/ui/marble-panel";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";

/** Dark card with a soft glow and fine hairlines, set on the light panel. */
function GlowCard({ className, glow, children }: { className?: string; glow: "warm" | "cool"; children: ReactNode }) {
  return (
    <div className={cn("surface-dark relative isolate overflow-hidden rounded-xl border border-line", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className={cn(
            "absolute size-[36rem] rounded-full opacity-25 blur-[110px]",
            glow === "warm" ? "-right-40 -bottom-60 bg-glow-coral" : "-top-60 -left-40 bg-glow-blue",
          )}
        />
        <div className="absolute -right-20 -bottom-40 size-[28rem] rounded-full bg-glow-violet opacity-20 blur-[110px]" />
        <div className="absolute inset-0 hairlines [mask-image:linear-gradient(120deg,transparent_30%,black)]" />
      </div>
      {children}
    </div>
  );
}

// TODO(content): example figures; replace with a real client result.
const weeklyHours = [12, 11.5, 12.5, 12, 3, 2, 1.5, 1.5];
const LAUNCH_WEEK = 4;

function HoursChart() {
  const max = Math.max(...weeklyHours);
  return (
    <div className="rounded-lg border border-line-strong bg-canvas/70 p-5 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <MonoLabel>Hours on invoice entry, per week</MonoLabel>
        <MonoLabel>Example</MonoLabel>
      </div>
      <div className="relative mt-6 flex h-40 items-end gap-2">
        {weeklyHours.map((hours, index) => (
          <span
            key={index}
            style={{ height: `${(hours / max) * 100}%`, "--grow-delay": `${index * 60}ms` } as CSSProperties}
            className={cn("grow-y flex-1 rounded-t-sm", index < LAUNCH_WEEK ? "bg-line-strong" : "bg-accent")}
          />
        ))}
        <span
          style={{ left: `${(LAUNCH_WEEK / weeklyHours.length) * 100}%` }}
          className="absolute inset-y-0 -ml-1 border-l border-dashed border-fg-3"
        >
          <span className="absolute -top-1 left-2 font-mono text-[10px] text-fg-2">Launch</span>
        </span>
      </div>
      <div className="mt-4 flex justify-between font-mono text-[11px] text-fg-3">
        <span>12 h before</span>
        <span className="text-fg-1">1.5 h after</span>
      </div>
    </div>
  );
}

const enquiries = [
  { from: "Web form · Kitchen refit quote", time: "1m 12s" },
  { from: "Phone · Viewing request", time: "0m 48s" },
  { from: "Email · Bulk order question", time: "2m 05s" },
];

function RepliesVisual() {
  return (
    <ul className="space-y-2">
      {enquiries.map((item) => (
        <li key={item.from} className="flex items-center justify-between gap-3 rounded-md border border-line bg-canvas/60 px-3 py-2.5 backdrop-blur-md">
          <span className="truncate text-sm text-fg-2">{item.from}</span>
          <span className="shrink-0 rounded-full bg-accent-tint px-2 py-0.5 font-mono text-[11px] text-fg-1">
            Replied in {item.time}
          </span>
        </li>
      ))}
    </ul>
  );
}

const checks = [
  { label: "Supplier matches purchase order", ok: true },
  { label: "VAT number valid", ok: true },
  { label: "Total differs from PO by $42", ok: false },
];

function ChecksVisual() {
  return (
    <ul className="space-y-2">
      {checks.map((item) => (
        <li key={item.label} className="flex items-center gap-3 rounded-md border border-line bg-canvas/60 px-3 py-2.5 text-sm backdrop-blur-md">
          {item.ok ? (
            <Check aria-hidden="true" size={16} strokeWidth={1.5} className="shrink-0 text-success" />
          ) : (
            <TriangleAlert aria-hidden="true" size={16} strokeWidth={1.5} className="shrink-0 text-warning" />
          )}
          <span className={item.ok ? "text-fg-2" : "text-fg-1"}>{item.label}</span>
          {!item.ok && <span className="ml-auto shrink-0 font-mono text-[11px] text-warning">To review</span>}
        </li>
      ))}
    </ul>
  );
}

function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <ButtonLink href={href} variant="secondary" className="bg-canvas/40 backdrop-blur-md">
      {children} <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
    </ButtonLink>
  );
}

export function Benefits() {
  return (
    <MarblePanel aria-labelledby="benefits-title" className="relative overflow-hidden">
      {/* Dashed guides just outside the content edges. */}
      <div aria-hidden="true" className="container-page pointer-events-none absolute inset-0">
        <div className="-mx-4 hidden h-full border-x border-dashed border-sand md:block lg:-mx-10" />
      </div>

      <div className="container-page section-y-tight relative">
        <SectionHeading
          eyebrow="What you get"
          title="Less admin."
          titleRest="More room to grow."
          aside={<ButtonLink href={siteConfig.bookingHref}>Book a call</ButtonLink>}
          headingId="benefits-title"
        />

        <div className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Reveal className="lg:col-span-2">
            <GlowCard glow="warm" className="grid grid-cols-1 gap-10 p-8 md:p-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-16">
              <div className="flex flex-col items-start gap-6">
                <SampleChip />
                <h3 className="text-h2">Hours back, every week.</h3>
                <p className="text-lg">
                  No more re-typing and chasing between tools. That time goes back to customers and
                  sales.
                </p>
                <div className="w-full max-w-md">
                  <div className="flex justify-between text-sm">
                    <span className="text-fg-2">Example: invoice entry handled automatically</span>
                    <span className="font-mono text-fg-1">88%</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-wash">
                    <div className="grow-x h-full w-[88%] rounded-full bg-inverse" />
                  </div>
                </div>
                <CardLink href="/services#workflow-automation">How automation works</CardLink>
              </div>
              <HoursChart />
            </GlowCard>
          </Reveal>

          <Reveal index={1}>
            <GlowCard glow="cool" className="flex h-full flex-col gap-8 p-8 md:p-10">
              <RepliesVisual />
              <div className="mt-auto flex flex-col items-start gap-4">
                <h3 className="text-h3">Replies in minutes, not days.</h3>
                <p>Every enquiry answered at any hour, so fewer leads go cold.</p>
                <CardLink href="/services#voice-ai">Chat and voice AI</CardLink>
              </div>
            </GlowCard>
          </Reveal>

          <Reveal index={2}>
            <GlowCard glow="warm" className="flex h-full flex-col gap-8 p-8 md:p-10">
              <ChecksVisual />
              <div className="mt-auto flex flex-col items-start gap-4">
                <h3 className="text-h3">Fewer mistakes to fix.</h3>
                <p>Every record checked the same way; anything unusual goes to a person.</p>
                <CardLink href="/services#data-extraction">Data extraction</CardLink>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </MarblePanel>
  );
}
