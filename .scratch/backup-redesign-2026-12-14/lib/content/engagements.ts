// TODO(content): add prices here only if they should be public.
export type Engagement = {
  name: string;
  term: string;
  text: string;
  includes: string[];
  featured: boolean;
};

export const engagements: readonly Engagement[] = [
  {
    name: "Automation audit",
    term: "1–2 weeks · fixed fee",
    text: "We map how your team works and find the tasks worth automating first.",
    includes: ["Process map", "Roadmap with ROI estimates", "A recommendation you can take anywhere"],
    featured: true,
  },
  {
    name: "Build",
    term: "Fixed scope · fixed price",
    text: "We design, build and launch one system, at a price agreed before we start.",
    includes: ["Weekly demos", "Testing and launch", "Documentation and handover"],
    featured: false,
  },
  {
    name: "Partner",
    term: "Monthly retainer",
    text: "Ongoing improvements, support and new automations as your business changes.",
    includes: ["Monitoring and fixes", "A monthly results report", "New work prioritised with you"],
    featured: false,
  },
];
