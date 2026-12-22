import Link from "next/link";
import { Plus } from "lucide-react";
import { OpenAssistantButton } from "@/components/assistant/open-assistant-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs, HOME_FAQ_COUNT } from "@/lib/content/faq";

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="section-y-tight">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="flex flex-col items-start gap-8 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered."
            sentence="Something else on your mind? Ask the assistant, or reach a person."
            headingId="faq-title"
          />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <OpenAssistantButton />
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center font-ui text-fg-2 transition-colors duration-150 hover:text-fg-1"
            >
              Contact us <span aria-hidden="true">&nbsp;→</span>
            </Link>
          </div>
        </div>
        <Reveal className="faq border-t border-line">
          {faqs.slice(0, HOME_FAQ_COUNT).map((item) => (
            <details key={item.q} name="faq" className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-ui text-fg-1 transition-colors duration-150 hover:text-fg-2 [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.5}
                  className="shrink-0 text-fg-3 transition-transform duration-300 ease-out-quart group-open:rotate-45"
                />
              </summary>
              <p className="pb-6 text-body">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
