import { SampleChip } from "@/components/ui/badge";
import { Placeholder } from "@/components/ui/placeholder";
import { Reveal } from "@/components/ui/reveal";

// TODO(content): sample quote. Replace with a real testimonial, with the client's permission.
export function Testimonial() {
  return (
    <section aria-label="Client testimonial" className="section-y">
      <Reveal className="container-page">
        <figure className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <SampleChip />
          <blockquote className="text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.3] font-heading tracking-[-0.02em] text-balance text-fg-1">
            “We used to spend every Monday building the same report by hand. Now it’s waiting in our
            inbox when we arrive, and the team spends that time with customers.”
          </blockquote>
          <figcaption className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-fg-3">
            <Placeholder>Client name</Placeholder>
            <span aria-hidden="true">·</span>
            <Placeholder>Role, Company</Placeholder>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
