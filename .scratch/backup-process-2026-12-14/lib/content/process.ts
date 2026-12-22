import { Hammer, PenTool, Rocket, Search, type LucideIcon } from "lucide-react";

export type ProcessStep = { name: string; duration: string; description: string; icon: LucideIcon };

export const processSteps: readonly ProcessStep[] = [
  {
    name: "Discover",
    duration: "Week 1",
    description: "We map where your team's hours go and pick the task with the best return.",
    icon: Search,
  },
  {
    name: "Design",
    duration: "Week 2",
    description: "A clickable prototype, a fixed scope and success agreed in numbers.",
    icon: PenTool,
  },
  {
    name: "Build",
    duration: "Weeks 3–6",
    description: "Short cycles, with working software to try every week.",
    icon: Hammer,
  },
  {
    name: "Launch and improve",
    duration: "Ongoing",
    description: "We launch with your team, train them and keep improving it.",
    icon: Rocket,
  },
];
