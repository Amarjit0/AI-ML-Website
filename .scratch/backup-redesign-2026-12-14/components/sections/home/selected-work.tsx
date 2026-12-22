import { CaseStudyCard } from "@/components/work/case-study-card";
import { ButtonLink } from "@/components/ui/button";
import { MarblePanel } from "@/components/ui/marble-panel";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCaseStudies } from "@/lib/work";

const HOME_COUNT = 2;

export async function SelectedWork() {
  const studies = (await getCaseStudies()).slice(0, HOME_COUNT);
  return (
    <MarblePanel id="work" aria-labelledby="work-title">
      <div className="container-page section-y-tight">
        <SectionHeading
          eyebrow="Selected work"
          title="Real problems."
          titleRest="Measurable results."
          headingId="work-title"
          aside={
            <ButtonLink href="/work" variant="secondary">
              View all work <span aria-hidden="true">→</span>
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {studies.map((study, index) => (
            <Reveal as="li" key={study.slug} index={index}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </ul>
      </div>
    </MarblePanel>
  );
}
