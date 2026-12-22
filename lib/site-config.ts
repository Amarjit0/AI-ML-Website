import {
  AudioLines,
  Bot,
  FileText,
  LayoutDashboard,
  Plug,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/*
 * Site-wide strings and links.
 * An empty string means "not provided yet": the UI shows a marked placeholder.
 */

// TODO(content): company name, contact email, booking month, social links, location and registration.
const company = {
  name: "",
  contactEmail: "",
  bookingMonth: "",
  /** City and country, e.g. "Manchester, UK". */
  location: "",
  /** Where and under what number the company is registered, e.g. "Registered in England and Wales, no. 01234567". */
  registration: "",
  social: { linkedin: "", x: "", github: "" },
};

const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

export const siteConfig = {
  ...company,
  /** For places that can only take plain text, such as page titles. */
  displayName: company.name || "[Company name]",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // TODO(content): confirm the positioning line (this is the example from the spec).
  positioning:
    "We build AI agents and custom software that take the busywork out of growing a business.",
  bookingHref: bookingUrl || "/contact",
} as const;

/**
 * The person a visitor meets on the first call. TODO(content): name, role, a real
 * photo in /public (path here, e.g. "/founder.jpg") and one plain sentence about them.
 */
export const founder = {
  name: "",
  role: "",
  photo: "",
  bio: "",
};

export const announcement = {
  /** Change the id to show a new announcement to people who dismissed this one. */
  id: "voice-agents",
  text: "New: AI voice agents that answer and qualify inbound calls",
  shortText: "New: AI voice agents for calls",
  href: "/services#voice-ai",
} as const;

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
] as const;

export const serviceSlugs = [
  "ai-agents",
  "workflow-automation",
  "data-extraction",
  "internal-tools",
  "integrations",
  "voice-ai",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Short name for chips and filters. */
  shortName: string;
  /** One line, for menus. */
  summary: string;
  /** One sentence on what the client gets, for cards. */
  benefit: string;
  icon: LucideIcon;
};

export const services: readonly Service[] = [
  {
    slug: "ai-agents",
    name: "AI agents and assistants",
    shortName: "AI agents",
    summary: "Software that handles multi-step tasks and asks when unsure.",
    benefit:
      "Assistants that work through multi-step tasks in your tools, and check with a person before anything risky.",
    icon: Bot,
  },
  {
    slug: "workflow-automation",
    name: "Workflow automation",
    shortName: "Automation",
    summary: "Repetitive steps between people and tools, run for you.",
    benefit:
      "The copy-and-paste steps between your apps, done automatically and logged so you can see every run.",
    icon: Workflow,
  },
  {
    slug: "data-extraction",
    name: "Document and data extraction",
    shortName: "Data extraction",
    summary: "Turn invoices, forms and emails into clean records.",
    benefit:
      "Invoices, forms and contracts read for you and entered into your systems, with doubtful fields flagged.",
    icon: FileText,
  },
  {
    slug: "internal-tools",
    name: "Internal tools and dashboards",
    shortName: "Internal tools",
    summary: "One screen for the work your team tracks in spreadsheets.",
    benefit: "One live screen for the numbers your team rebuilds in spreadsheets every week.",
    icon: LayoutDashboard,
  },
  {
    slug: "integrations",
    name: "Integrations and APIs",
    shortName: "Integrations",
    summary: "Connect the systems you already pay for.",
    benefit: "Your CRM, accounts, inbox and shop connected, so data is entered once and stays in sync.",
    icon: Plug,
  },
  {
    slug: "voice-ai",
    name: "Chat and voice AI",
    shortName: "Chat and voice",
    summary: "Answer customers by message or phone, day and night.",
    benefit: "Customers answered by chat or phone at any hour, with leads qualified and booked into your calendar.",
    icon: AudioLines,
  },
];

export function getService(slug: ServiceSlug): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

/** Shown wherever a proof number is still missing. TODO(content): replace with real figures. */
export const proofStats = {
  systemsShipped: "",
  hoursSavedMonthly: "",
  weeksToLaunch: "",
};

export const industries = [
  "E-commerce and retail",
  "Professional services",
  "Real estate",
  "Healthcare clinics",
  "Logistics",
  "Finance and accounting",
] as const;

// TODO(content): sample card for the Services menu; replaced by a real case study.
export const featuredCaseStudy = {
  href: "/work/invoice-automation",
  industry: "Professional services",
  headline: "Cut invoice processing from 3 days to 4 hours",
  sample: true,
} as const;

export const footerColumns = [
  {
    title: "Services",
    links: services.map((service) => ({
      label: service.name,
      href: `/services#${service.slug}`,
    })),
  },
  {
    title: "Work",
    links: [
      { label: "All work", href: "/work" },
      { label: "AI agents", href: "/work?service=ai-agents" },
      { label: "Workflow automation", href: "/work?service=workflow-automation" },
      { label: "Data extraction", href: "/work?service=data-extraction" },
    ],
  },
  {
    title: "Industries",
    // The industries section moves to the Work page in step 4.
    links: industries.map((industry) => ({ label: industry, href: "/work#industries" })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Process", href: "/#process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { title: "Legal", links: [{ label: "Privacy", href: "/privacy" }] },
] as const;
