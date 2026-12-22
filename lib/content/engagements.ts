/*
 * The three ways to buy. `price` is the starting price as it should be shown,
 * such as "£2,500"; an empty string shows a marked placeholder on the site and
 * keeps the assistant from quoting a number.
 */
export type Engagement = {
  name: string;
  term: string;
  /** Which process steps this covers, as shown on the home page. */
  steps: string;
  text: string;
  includes: string[];
  // TODO(content): starting prices, or leave empty to keep them unpublished.
  price: string;
  /** How the price is quoted, shown after it; empty when the term already says. */
  priceUnit: string;
  featured: boolean;
};

export const engagements: readonly Engagement[] = [
  {
    name: "Automation audit",
    term: "1–2 weeks · fixed fee",
    steps: "Step 01",
    text: "A paid first step. The roadmap is yours to use with us, with another team or on your own.",
    includes: ["Process map", "Roadmap with ROI estimates", "A recommendation you can take anywhere"],
    price: "",
    priceUnit: "",
    featured: true,
  },
  {
    name: "Build",
    term: "Fixed scope · fixed price",
    steps: "Steps 02–03",
    text: "One system designed, built and launched, at a price agreed before we start.",
    includes: ["Weekly demos", "Testing and launch", "Documentation and handover"],
    price: "",
    priceUnit: "per project",
    featured: false,
  },
  {
    name: "Partner",
    term: "Monthly retainer, after launch",
    steps: "Step 04 onwards",
    text: "We watch, fix and extend what we built as your business changes.",
    includes: ["Monitoring and fixes", "A monthly results report", "New work prioritised with you"],
    price: "",
    priceUnit: "per month",
    featured: false,
  },
];

/** True once at least one starting price is published. */
export const hasPublicPrices = engagements.some((item) => item.price !== "");
