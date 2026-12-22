import { Hammer, PenTool, Rocket, Search, type LucideIcon } from "lucide-react";

export type ProcessStep = {
  name: string;
  duration: string;
  /** The promise of the step, in a few words. */
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: readonly ProcessStep[] = [
  {
    name: "Discover",
    duration: "Week 1",
    title: "Find the hours.",
    description: "We time every repetitive task your team does and pick the one that pays back fastest.",
    icon: Search,
  },
  {
    name: "Design",
    duration: "Week 2",
    title: "See it before we build it.",
    description: "A clickable prototype, a fixed price and one number we agree to move.",
    icon: PenTool,
  },
  {
    name: "Build",
    duration: "Weeks 3–6",
    title: "Ship every week.",
    description: "Working software to try every week, so you're testing, not waiting.",
    icon: Hammer,
  },
  {
    name: "Launch",
    duration: "Ongoing",
    title: "Go live. Keep improving.",
    description: "We train your team, watch the numbers and move on to the next task.",
    icon: Rocket,
  },
];
