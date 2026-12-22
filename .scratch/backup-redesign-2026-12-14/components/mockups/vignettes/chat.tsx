import { Wrench } from "lucide-react";

export function ChatVignette() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 text-sm">
      <p className="step-1 ml-auto max-w-[80%] rounded-lg rounded-br-sm bg-inverse px-3 py-2 text-on-inverse">
        Can you chase the unpaid invoices from March?
      </p>
      <p className="step-2 flex w-fit items-center gap-2 rounded-full border border-line-strong bg-card px-3 py-1 font-mono text-[11px] whitespace-nowrap text-fg-2">
        <Wrench size={12} strokeWidth={1.5} className="text-accent" />
        find_invoices(overdue)
        <span className="text-success">7 found</span>
      </p>
      <p className="step-3 max-w-[85%] rounded-lg rounded-bl-sm border border-line bg-card px-3 py-2 text-fg-2">
        7 are overdue. I&apos;ve drafted a reminder for each one.
      </p>
      <p className="step-4 flex w-fit items-center gap-2 rounded-full bg-accent-tint px-3 py-1 font-mono text-[11px] text-fg-1">
        Waiting for your approval · Send 7
      </p>
    </div>
  );
}
