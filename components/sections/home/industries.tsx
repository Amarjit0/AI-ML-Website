import { IndustryTabs, type IndustryTab } from "@/components/sections/home/industry-tabs";
import { MarblePanel } from "@/components/ui/marble-panel";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { industries as industryList } from "@/lib/site-config";
import { getCaseStudies } from "@/lib/work";

type Industry = (typeof industryList)[number];

const content: Record<Industry, Omit<IndustryTab, "name" | "caseStudy"> & { caseStudy: string }> = {
  "E-commerce and retail": {
    intro: "Busy seasons stop meaning a buried inbox and a stock sheet nobody trusts.",
    useCases: [
      "Answer order, delivery and returns questions by chat, at any hour",
      "Keep stock and orders in sync between your shop, warehouse and accounts",
      "Flag risky orders and large refunds for a person to approve",
    ],
    caseStudy: "support-triage",
  },
  "Professional services": {
    intro: "Less time on paperwork between the work clients actually pay for.",
    useCases: [
      "Draft proposals and engagement letters from a short brief",
      "Turn timesheets into invoices without re-typing",
      "Search years of past work and documents in plain English",
    ],
    caseStudy: "invoice-automation",
  },
  "Real estate": {
    intro: "Every enquiry answered while the applicant is still looking.",
    useCases: [
      "Answer and qualify enquiries from listing sites within minutes",
      "Book viewings straight into agents' calendars",
      "Prepare tenancy and sale paperwork from a single form",
    ],
    caseStudy: "lead-response",
  },
  "Healthcare clinics": {
    intro: "Front-desk work handled, so staff can focus on patients.",
    useCases: [
      "Take bookings and reschedules by phone, day and night",
      "Send reminders so fewer appointments are missed",
      "Turn intake forms into records, checked by staff before saving",
    ],
    caseStudy: "lead-response",
  },
  Logistics: {
    intro: "One version of the truth, from dispatch to delivery.",
    useCases: [
      "Read delivery notes and proofs of delivery automatically",
      "See orders, drivers and exceptions on one live screen",
      "Tell customers when a delivery changes, before they call",
    ],
    caseStudy: "operations-dashboard",
  },
  "Finance and accounting": {
    intro: "Month-end without the late nights.",
    useCases: [
      "Pull invoices and receipts from inboxes into your ledger",
      "Match payments to invoices and flag the gaps",
      "Build month-end reports with numbers that tie back to source",
    ],
    caseStudy: "invoice-automation",
  },
};

export async function Industries() {
  const studies = await getCaseStudies();
  const tabs: IndustryTab[] = Object.entries(content).map(([name, item]) => {
    const study = studies.find((s) => s.slug === item.caseStudy);
    if (!study) throw new Error(`Industries: unknown case study "${item.caseStudy}"`);
    return {
      name,
      intro: item.intro,
      useCases: item.useCases,
      caseStudy: { href: `/work/${study.slug}`, title: study.title, sample: study.sample },
    };
  });

  return (
    <MarblePanel id="industries" aria-labelledby="industries-title">
      <div className="container-page section-y">
        <SectionHeading
          eyebrow="Industries"
          title="Built around how your industry works."
          sentence="The same building blocks, shaped to the tasks that slow your kind of business down."
          headingId="industries-title"
        />
        <Reveal>
          <IndustryTabs tabs={tabs} />
        </Reveal>
      </div>
    </MarblePanel>
  );
}
