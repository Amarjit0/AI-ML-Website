import Link from "next/link";
import { CaseStudyCover } from "@/components/mockups/covers";
import { SampleChip } from "@/components/ui/badge";
import { getService } from "@/lib/site-config";
import type { CaseStudy } from "@/lib/work";

const chip =
  "rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-fg-3 uppercase";

export function CaseStudyCard({
  study,
  headingLevel = "h3",
}: {
  study: CaseStudy;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col gap-5 rounded-xl border border-line bg-card p-3 pb-6 shadow-card transition-[border-color,translate] duration-300 ease-out-quart hover:-translate-y-0.5 hover:border-line-strong">
      <CaseStudyCover cover={study.cover} />
      <div className="flex flex-1 flex-col gap-4 px-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className={chip}>{study.industry}</span>
          <span className={chip}>{getService(study.services[0]!).shortName}</span>
          {study.sample && <SampleChip />}
        </div>
        <Heading className="text-h3">
          <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
            {study.title}
          </Link>
        </Heading>
        <p className="text-fg-3">{study.client}</p>
        <p
          aria-hidden="true"
          className="mt-auto font-ui text-link transition-colors duration-150 group-hover:text-link-hover"
        >
          Read case study →
        </p>
      </div>
    </article>
  );
}
