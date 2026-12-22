import { BookOpen, Cloud, FileKey2, ShieldCheck, UserCheck, type LucideIcon } from "lucide-react";

// Certifications and compliance badges go here only once they are real.
export type TrustPoint = { title: string; short: string; text: string; icon: LucideIcon };

export const trustPoints: readonly TrustPoint[] = [
  {
    title: "Your code and IP are yours.",
    short: "You own the code",
    text: "You own the code, the prompts and the data from day one. No licence fees to keep using it.",
    icon: FileKey2,
  },
  {
    title: "Your data never trains models.",
    short: "Your data never trains models",
    text: "We use AI providers that don't train on your data, and sign an NDA before we see anything.",
    icon: ShieldCheck,
  },
  {
    title: "Your cloud or ours.",
    short: "Your cloud or ours",
    text: "Run it in your own cloud account, or let us host and maintain it for you.",
    icon: Cloud,
  },
  {
    title: "A person approves anything risky.",
    short: "A person approves anything risky",
    text: "Payments, refunds and anything customer-facing can wait for a human to say yes.",
    icon: UserCheck,
  },
  {
    title: "Full documentation and handover.",
    short: "Full handover",
    text: "Plain-English guides, a recorded walkthrough and everything your team or another developer needs.",
    icon: BookOpen,
  },
];
