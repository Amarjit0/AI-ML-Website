import { engagements } from "@/lib/content/engagements";
import { faqs } from "@/lib/content/faq";
import { processSteps } from "@/lib/content/process";
import { services, siteConfig, type ServiceSlug } from "@/lib/site-config";

/*
 * Keyword answers used when no AI model is configured, or when the model
 * can't be reached. Every answer comes straight from the site's own copy.
 */

export type LocalReply = { text: string; checkAvailability: boolean };

type Entry = { keywords: string[]; answer: string; weight?: number };

const faq = (question: string) => faqs.find((item) => item.q === question)?.a ?? "";

const serviceKeywords: Record<ServiceSlug, string[]> = {
  "ai-agents": ["agent", "agents", "assistant", "assistants", "gpt", "chatgpt", "llm"],
  "workflow-automation": ["automation", "automate", "automations", "workflow", "workflows", "zapier", "repetitive", "manual"],
  "data-extraction": ["invoice", "invoices", "document", "documents", "pdf", "pdfs", "extraction", "extract", "forms", "contracts", "ocr"],
  "internal-tools": ["dashboard", "dashboards", "internal", "reporting", "reports", "spreadsheet", "spreadsheets", "excel"],
  integrations: ["integration", "integrations", "integrate", "api", "apis", "crm", "sync", "connect"],
  "voice-ai": ["voice", "phone", "receptionist", "chatbot", "chatbots", "whatsapp", "calls"],
};

const contactAnswer = siteConfig.contactEmail
  ? `You can email the team at ${siteConfig.contactEmail}, or use the form on /contact. The quickest way to talk is a free 30-minute call.`
  : "You can reach the team through /contact. The quickest way to talk is a free 30-minute call, and I can check the free times for you.";

const entries: Entry[] = [
  {
    keywords: ["hi", "hello", "hey", "morning", "afternoon", "evening"],
    answer: "Hello. Ask me anything about what we build, how projects run or what it costs. I can also check when the team is free for a call.",
  },
  {
    keywords: ["what", "services", "offer", "build", "do", "help", "make", "provide"],
    weight: 0.6,
    answer: `We build six kinds of software that take repetitive work off your team:\n${services.map((service) => `- ${service.name}`).join("\n")}\nThere's more on each at /services.`,
  },
  ...services.map((service) => ({
    keywords: serviceKeywords[service.slug],
    weight: 1.5,
    answer: `${service.name}: ${service.benefit} More at /services#${service.slug}.`,
  })),
  { keywords: ["cost", "costs", "price", "prices", "pricing", "much", "budget", "fee", "fees", "expensive", "quote", "cheap"], answer: faq("What does it cost?") },
  { keywords: ["long", "timeline", "timelines", "weeks", "quickly", "fast", "duration", "soon", "deadline"], answer: faq("How long does a project take?") },
  { keywords: ["technical", "developers", "developer", "engineers", "programmers", "skills", "staff", "hire"], answer: faq("Do we need technical staff?") },
  { keywords: ["model", "models", "openai", "claude", "anthropic", "gemini", "llama"], answer: faq("Which AI models do you use?") },
  { keywords: ["break", "breaks", "broken", "support", "maintenance", "maintain", "fix", "bug", "bugs", "monitoring"], answer: faq("What happens if something breaks?") },
  { keywords: ["own", "owns", "ownership", "ip", "license", "licence", "lock", "code", "source"], answer: faq("Who owns the code?") },
  { keywords: ["data", "privacy", "private", "secure", "security", "gdpr", "nda", "confidential", "safe"], answer: faq("How do you handle our data?") },
  { keywords: ["tools", "existing", "stack", "hubspot", "xero", "quickbooks", "shopify", "salesforce", "sheets"], answer: faq("Can you work with the tools we already use?") },
  {
    keywords: ["audit", "start", "begin", "engagement", "engagements", "retainer", "partner", "plans", "packages", "options"],
    answer: `There are three ways to work with us:\n${engagements.map((item) => `- ${item.name} (${item.term}): ${item.text}`).join("\n")}\nMost clients start with the audit.`,
  },
  {
    keywords: ["process", "steps", "approach", "methodology", "kickoff", "phases"],
    answer: `Four steps, each ending with something you can see or use:\n${processSteps.map((step) => `- ${step.name} (${step.duration}): ${step.description} You get ${step.deliverable.toLowerCase()}.`).join("\n")}`,
  },
  {
    keywords: ["case", "studies", "examples", "example", "portfolio", "projects", "clients", "results"],
    answer: "You'll find example projects at /work, each with the problem, what we built and how it works.",
  },
  { keywords: ["email", "contact", "reach", "human", "person", "someone"], answer: contactAnswer },
];

const bookingKeywords = [
  "book", "booking", "call", "meeting", "meet", "schedule", "slot", "slots", "available",
  "availability", "appointment", "demo", "instant", "today", "tomorrow", "calendar", "free", "chat",
];

function tokens(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
}

const yes = ["yes", "yeah", "yep", "sure", "ok", "okay", "please", "go", "absolutely"];

/** `previous` is the assistant's last message, so a plain "yes" can follow up an offer. */
export function localReply(question: string, previous = ""): LocalReply {
  const words = tokens(question);
  if (/check when/i.test(previous) && words.some((word) => yes.includes(word)) && words.length <= 4) {
    return { text: "Let me check when the team is free.", checkAvailability: true };
  }
  const bookingScore = words.filter((word) => bookingKeywords.includes(word)).length * 1.2;

  let best: { entry: Entry; score: number } | null = null;
  for (const entry of entries) {
    const score = words.filter((word) => entry.keywords.includes(word)).length * (entry.weight ?? 1);
    // A single weak word such as "what" isn't enough to pick an answer.
    if (score >= 1 && (!best || score > best.score)) best = { entry, score };
  }

  if (bookingScore > 0 && bookingScore >= (best?.score ?? 0)) {
    return { text: "Let me check when the team is free.", checkAvailability: true };
  }
  if (best) return { text: best.entry.answer, checkAvailability: false };
  return {
    text: "I don't want to guess on that one. The team can answer it properly on a free 30-minute call. Shall I check when they're free?",
    checkAvailability: false,
  };
}
