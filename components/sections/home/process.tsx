import { ProcessStage } from "@/components/sections/home/process-stage";
import { SectionHeading } from "@/components/ui/section-heading";

export function Process() {
  return (
    <section id="process" className="section-y-tight relative isolate">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 grid-lines [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]"
      />
      <div className="container-page">
        <SectionHeading eyebrow="How we work" title="From bottleneck to live software." titleRest="In six weeks." />
        <ProcessStage />
      </div>
    </section>
  );
}
