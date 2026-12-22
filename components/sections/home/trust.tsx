import { MarblePanel } from "@/components/ui/marble-panel";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { trustPoints as points } from "@/lib/content/trust";

export function Trust() {
  return (
    <MarblePanel aria-labelledby="trust-title">
      <div className="container-page section-y">
        <SectionHeading
          eyebrow="Trust"
          title="You own everything we build."
          sentence="Control, privacy and a clean handover are part of every project, not extras."
          headingId="trust-title"
        />
        <ul className="mt-16 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6">
          {points.map(({ title, text, icon: Icon }, index) => (
            <Reveal
              as="li"
              key={title}
              index={index}
              className={cn(
                "flex flex-col gap-4 rounded-lg border border-line bg-card p-8 shadow-card",
                index < 3 ? "lg:col-span-2" : "lg:col-span-3",
              )}
            >
              <Icon aria-hidden="true" size={24} strokeWidth={1.5} className="text-fg-1" />
              <h3 className="text-h4">{title}</h3>
              <p className="text-fg-3">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </MarblePanel>
  );
}
