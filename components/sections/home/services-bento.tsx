import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowRight } from "lucide-react";
import { ChatVignette } from "@/components/mockups/vignettes/chat";
import { DashboardVignette } from "@/components/mockups/vignettes/dashboard";
import { ExtractionVignette } from "@/components/mockups/vignettes/extraction";
import { IntegrationsVignette } from "@/components/mockups/vignettes/integrations";
import { VoiceVignette } from "@/components/mockups/vignettes/voice";
import { WorkflowVignette } from "@/components/mockups/vignettes/workflow";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";
import { services, type ServiceSlug } from "@/lib/site-config";

const vignettes: Record<ServiceSlug, ComponentType> = {
  "ai-agents": ChatVignette,
  "workflow-automation": WorkflowVignette,
  "data-extraction": ExtractionVignette,
  "internal-tools": DashboardVignette,
  integrations: IntegrationsVignette,
  "voice-ai": VoiceVignette,
};

// The first two are the large tiles.
const LARGE_COUNT = 2;

export function ServicesBento() {
  return (
    <section id="services" className="section-y-tight">
      <div className="container-page">
        <SectionHeading
          eyebrow="What we build"
          title="Six ways to buy back time."
          titleRest="Built around your business."
          link={{ label: "Explore services", href: "/services" }}
        />

        <ul className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service, index) => {
            const Vignette = vignettes[service.slug];
            const large = index < LARGE_COUNT;
            return (
              <Reveal
                as="li"
                key={service.slug}
                index={index}
                className={cn(large ? "lg:col-span-6" : "lg:col-span-3", "flex")}
              >
                  <Card className="group relative flex w-full flex-col gap-6 overflow-hidden p-0">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "flex items-center justify-center border-b border-line-subtle px-6 hairlines [mask-image:linear-gradient(black_70%,transparent)]",
                        large ? "h-64" : "h-44 lg:h-52",
                      )}
                    >
                      <Vignette />
                    </div>
                    <div className={cn("flex flex-1 items-end px-6 pb-6", large && "lg:gap-4")}>
                      <p className="flex-1 text-lg text-fg-3">
                        <span className="font-ui text-fg-1">{service.name}.</span> {service.benefit}
                      </p>
                      {/* The link stretches over the whole card. Its arrow sits in the card's top
                          corner so the text gets the full width; only the two wide desktop cards
                          have room to keep it beside the text. */}
                      <Link
                        href={`/services#${service.slug}`}
                        aria-label={`More about ${service.name}`}
                        className={cn(
                          "group/arrow shrink-0 after:absolute after:inset-0",
                          large ? "max-lg:focus-visible:outline-none" : "focus-visible:outline-none",
                        )}
                      >
                        <span
                          className={cn(
                            "absolute top-4 right-4 flex size-11 items-center justify-center rounded-full border border-line-strong bg-canvas/70 text-fg-1 backdrop-blur-md transition-[background-color,scale] duration-200 group-hover:bg-wash group-active/arrow:scale-95 group-focus-visible/arrow:outline-2 group-focus-visible/arrow:outline-offset-2 group-focus-visible/arrow:outline-accent",
                            large && "lg:static lg:bg-transparent lg:backdrop-blur-none lg:group-focus-visible/arrow:outline-none",
                          )}
                        >
                          <ArrowRight aria-hidden="true" size={16} strokeWidth={1.5} />
                        </span>
                      </Link>
                    </div>
                  </Card>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
