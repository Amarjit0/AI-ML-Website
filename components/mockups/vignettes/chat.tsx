import { Wrench } from "lucide-react";

export function ChatVignette() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 text-sm">
      <p className="step-1 ml-auto max-w-[80%] rounded-lg rounded-br-sm bg-inverse px-3 py-2 text-on-inverse">
        Who hasn&apos;t reordered since March?
      </p>
      <p className="step-2 flex w-fit items-center gap-2 rounded-full border border-line-strong bg-card px-3 py-1 font-mono text-[11px] whitespace-nowrap text-fg-2">
        <Wrench size={12} strokeWidth={1.5} className="text-accent" />
        find_customers(lapsed)
        <span className="text-success">14 found</span>
      </p>
      <p className="step-3 max-w-[85%] rounded-lg rounded-bl-sm border border-line bg-card px-3 py-2 text-fg-2">
        14 have gone quiet. I&apos;ve drafted a check-in for each one.
      </p>
      <p className="step-4 flex w-fit items-center gap-2 rounded-full bg-accent-tint px-3 py-1 font-mono text-[11px] text-fg-1">
        Waiting for your approval · Send 14
      </p>
    </div>
  );
}
