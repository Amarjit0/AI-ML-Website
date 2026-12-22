import { Placeholder } from "@/components/ui/placeholder";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { proofStats } from "@/lib/site-config";

// TODO(content): real figures. Until then each value shows as a marked placeholder.
const stats = [
  { value: proofStats.systemsShipped, unit: "", label: "systems shipped and running" },
  { value: proofStats.hoursSavedMonthly, unit: "hrs", label: "saved for clients every month" },
  { value: proofStats.weeksToLaunch, unit: "wks", label: "average from kickoff to launch" },
];

export function Results() {
  return (
    <section aria-labelledby="results-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Results"
          title="Numbers we report on."
          titleRest="Not promises."
          headingId="results-title"
        />
        <dl className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} index={index} className="flex flex-col-reverse gap-3 bg-canvas p-8 md:p-10">
              <dt className="text-fg-3">{stat.label}</dt>
              <dd className="font-mono text-[clamp(2.75rem,5vw,4rem)] leading-none tracking-[-0.04em] text-fg-1">
                {stat.value || <Placeholder>N</Placeholder>}
                {stat.unit && <span className="ml-2 text-h4 text-fg-3">{stat.unit}</span>}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
