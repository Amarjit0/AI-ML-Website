/*
 * Answers to common questions. The home page shows the first few; the assistant
 * knows all of them. Keep answers factual: the assistant repeats them to visitors.
 */
export type Faq = { q: string; a: string };

export const faqs: readonly Faq[] = [
  {
    q: "How long does a project take?",
    a: "An audit takes one to two weeks. Most builds take four to eight weeks from kickoff to launch, and you see working software every week along the way.",
  },
  {
    q: "What does it cost?",
    a: "The audit is a fixed fee. After it, we quote each build at a fixed price, with the expected savings alongside, so you can judge the return before committing.",
  },
  {
    q: "Do we need technical staff?",
    a: "No. We handle the technical side and explain decisions in plain English. Your team needs to know the work, not the code.",
  },
  {
    q: "Can you work with the tools we already use?",
    a: "Usually, yes. We connect to your existing CRM, accounting, inbox, shop and spreadsheets rather than asking you to switch.",
  },
  {
    q: "What happens if something breaks?",
    a: "Every system we build logs what it does and alerts us when something looks wrong. Under a Partner plan we fix issues for you; otherwise your team has the documentation to do it.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The code, configuration and data belong to you from day one, and you can move them to another provider whenever you like.",
  },
  {
    q: "How do you handle our data?",
    a: "We sign an NDA first, give access only to the people working on your project, and use AI providers that don't train on your data. You can also keep everything inside your own cloud.",
  },
  {
    q: "Which AI models do you use?",
    a: "We choose per task, weighing accuracy, cost and where your data may go. That can be a leading commercial model or an open model that runs in your own cloud. Some jobs need no AI at all.",
  },
];

/** How many questions the home page shows. */
export const HOME_FAQ_COUNT = 5;
