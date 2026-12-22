import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { OpenAssistantButton } from "@/components/assistant/open-assistant-button";
import { Orb } from "@/components/assistant/orb";
import { LiveDot, MonoLabel } from "@/components/mockups/window";
import { SampleChip } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { MarblePanel } from "@/components/ui/marble-panel";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/content/faq";

// A real question and the assistant's real source answer, so the preview shows what it says.
const PREVIEW_QUESTION = "What happens if something breaks?";
const previewAnswer = faqs.find((item) => item.q === PREVIEW_QUESTION)?.a.split(". ")[0];

/*
 * TODO(content): sample walk-through. Replace with a real project (and its real
 * results) when there is one; until then it stays labelled "Sample" and shows no figures.
 */
const walkthrough = {
  href: "/work/support-triage",
  industry: "E-commerce",
  title: "What we'd build for an online shop buried in support email",
  steps: [
    {
      label: "Challenge",
      text: "Most tickets ask where an order is. Each takes a person minutes to look up, and peaks leave the team days behind.",
    },
    {
      label: "What we'd build",
      text: "An assistant inside the existing helpdesk that tags each ticket, checks the order and courier, and answers or drafts a reply.",
    },
    {
      label: "What changes",
      text: "Simple questions answered the same day. Refunds over a set limit always go to a person.",
    },
  ],
} as const;

export function Proof() {
  return (
    <MarblePanel id="proof" aria-labelledby="proof-title">
      <div className="container-page section-y-tight">
        <SectionHeading
          eyebrow="Proof"
          title="Don't take our word for it."
          titleRest="Try one."
          headingId="proof-title"
        />

        <div className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Reveal className="flex">
            <GlowCard glow="cool" className="flex w-full flex-col gap-8 p-6 sm:p-8 md:p-10">
              <div aria-hidden="true" className="flex flex-col gap-3 text-sm">
                <span className="flex items-center gap-2">
                  <LiveDot />
                  <MonoLabel>Live on this page</MonoLabel>
                </span>
                <p className="ml-auto max-w-[80%] rounded-lg rounded-br-sm bg-inverse px-3 py-2 text-on-inverse">
                  {PREVIEW_QUESTION}
                </p>
                <div className="flex max-w-[90%] items-start gap-2.5">
                  <Orb className="size-6 shrink-0" />
                  <p className="rounded-lg rounded-tl-sm border border-line bg-canvas/60 px-3 py-2 text-fg-2 backdrop-blur-md">
                    {previewAnswer}.
                  </p>
                </div>
                <p className="mt-2 ml-auto max-w-[80%] rounded-lg rounded-br-sm bg-inverse px-3 py-2 text-on-inverse">
                  Is anyone free for a call this week?
                </p>
                <div className="flex items-center gap-2.5">
                  <Orb busy className="size-6 shrink-0" />
                  <span className="flex w-fit items-center gap-2 rounded-full border border-line-strong bg-canvas/60 px-3 py-1 font-mono text-[11px] text-fg-2 backdrop-blur-md">
                    <CalendarCheck size={12} strokeWidth={1.5} className="text-accent" />
                    check_availability(this_week)
                  </span>
                </div>
              </div>
              <div className="mt-auto flex flex-col items-start gap-4">
                <h3 className="text-h3">The assistant on this site is one of ours.</h3>
                <p>
                  It answers from our own pages and can book you a call. It&apos;s the kind of
                  system we build for your customers.
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <OpenAssistantButton label="Try the assistant" />
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center font-ui text-fg-2 transition-colors duration-150 hover:text-fg-1"
                  >
                    Prefer a person? Contact us
                  </Link>
                </div>
              </div>
            </GlowCard>
          </Reveal>

          <Reveal index={1} className="flex">
            <article className="group relative flex w-full flex-col gap-6 rounded-xl border border-line bg-card p-6 shadow-card sm:p-8 transition-[border-color,translate] duration-300 ease-out-quart hover:-translate-y-0.5 hover:border-line-strong md:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <SampleChip />
                <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-fg-3 uppercase">
                  {walkthrough.industry}
                </span>
                <span className="font-mono text-[11px] tracking-wide text-fg-3 uppercase">Walk-through</span>
              </div>
              <h3 className="text-h3">
                <Link href={walkthrough.href} className="after:absolute after:inset-0 after:rounded-xl">
                  {walkthrough.title}
                </Link>
              </h3>
              <dl className="flex flex-col border-t border-line">
                {walkthrough.steps.map((step, index) => (
                  <div key={step.label} className="grid grid-cols-1 gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <dt className="font-mono text-[11px] tracking-wide text-fg-3 uppercase sm:pt-1">
                      {String(index + 1).padStart(2, "0")} {step.label}
                    </dt>
                    <dd>{step.text}</dd>
                  </div>
                ))}
              </dl>
              <p
                aria-hidden="true"
                className="mt-auto inline-flex items-center gap-2 font-ui text-link transition-colors duration-150 group-hover:text-link-hover"
              >
                Read the full sample
                <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </MarblePanel>
  );
}
