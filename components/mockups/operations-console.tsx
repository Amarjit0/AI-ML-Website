import { ArrowUpRight } from "lucide-react";
import { RunLog } from "@/components/mockups/run-log";
import { LiveDot, MockWindow, MonoLabel } from "@/components/mockups/window";
import { cn } from "@/lib/cn";

const workflows = [
  { name: "Order entry", runs: "1,204 runs", tone: "bg-success", active: false },
  { name: "Lead qualification", runs: "386 runs", tone: "bg-success", active: false },
  { name: "Support triage", runs: "2,941 runs", tone: "bg-warning", active: false },
  { name: "Weekly reporting", runs: "12 runs", tone: "bg-success", active: false },
];

const kpis = [
  { label: "Hours saved this week", value: "126", trend: "↑ 18%", points: "0,22 12,20 24,21 36,15 48,16 60,10 72,8 84,4" },
  { label: "Error rate", value: "0.4%", trend: "↓ 0.3", points: "0,6 12,9 24,8 36,13 48,12 60,17 72,18 84,20" },
  { label: "Cost per task", value: "$0.08", trend: "↓ 12%", points: "0,8 12,7 24,12 36,11 48,14 60,15 72,17 84,18" },
];

function Sparkline({ points }: { points: string }) {
  return (
    <svg viewBox="0 0 84 24" className="h-6 w-20 overflow-visible" aria-hidden="true">
      <polyline
        points={points}
        pathLength={100}
        fill="none"
        className="animate-draw stroke-accent"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The hero's coded product UI. Decorative: its content is summarised for screen readers. */
export function OperationsConsole() {
  return (
    <>
      <p className="sr-only">
        Illustration of an operations console: four automated workflows (order entry, lead
        qualification, support triage and weekly reporting), a live log of tasks finishing with
        how long each took, and example weekly figures: 126 hours saved, a 0.4% error rate and
        $0.08 per task.
      </p>
      <MockWindow
        aria-hidden="true"
        title="Operations"
        status={
          <span className="flex items-center gap-2 font-mono text-[11px] text-fg-3">
            <LiveDot /> LIVE
          </span>
        }
        className="text-left"
      >
        <div className="grid grid-cols-1 md:grid-cols-[13rem_1fr] lg:grid-cols-[14rem_1fr_17rem]">
          <div className="hidden border-r border-line p-3 md:block">
            <MonoLabel className="px-2">Workflows</MonoLabel>
            <ul className="mt-3 space-y-1">
              {workflows.map((flow) => (
                <li
                  key={flow.name}
                  className={cn("rounded-md px-2 py-2", flow.active && "bg-wash")}
                >
                  <span className="flex items-center gap-2 text-sm font-ui text-fg-1">
                    <span className={cn("size-1.5 rounded-full", flow.tone)} />
                    {flow.name}
                  </span>
                  <span className="ml-3.5 font-mono text-[11px] text-fg-3">{flow.runs}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col p-4">
            <div className="flex items-center justify-between">
              <MonoLabel>Run log · All workflows</MonoLabel>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[11px] text-fg-3">
                today
              </span>
            </div>
            <div className="mt-4 h-52 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_30%)]">
              <RunLog />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-3 lg:grid-cols-1 lg:border-t-0 lg:border-l">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="flex items-end justify-between gap-3 bg-raised p-4">
                <div>
                  <MonoLabel>{kpi.label}</MonoLabel>
                  <p className="mt-1 flex items-baseline gap-2 font-mono text-h4 text-fg-1">
                    {kpi.value}
                    <span className="text-[11px] text-success">{kpi.trend}</span>
                  </p>
                </div>
                <Sparkline points={kpi.points} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[11px] text-fg-3">
          <span>4 workflows · 2 awaiting approval</span>
          <span className="hidden items-center gap-1 sm:flex">
            Open report <ArrowUpRight size={12} strokeWidth={1.5} />
          </span>
        </div>
      </MockWindow>
    </>
  );
}
