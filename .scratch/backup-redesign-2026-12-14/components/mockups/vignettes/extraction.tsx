import type { CSSProperties } from "react";

const fields = [
  { label: "Invoice", value: "INV-2041" },
  { label: "Due", value: "14 Apr" },
  { label: "Total", value: "$1,840.00" },
];

const scanDelay = (index: number) => ({ "--scan-delay": `${600 + index * 1450}ms` }) as CSSProperties;

export function ExtractionVignette() {
  return (
    <div className="grid w-full max-w-sm grid-cols-[1fr_auto_1.1fr] items-center gap-3">
      <div className="rounded-md bg-inverse p-3 text-on-inverse">
        <div className="mb-2 h-1.5 w-10 rounded-full bg-current opacity-30" />
        {fields.map((field, index) => (
          <p key={field.label} style={scanDelay(index)} className="animate-scan -mx-1 rounded-sm px-1 py-0.5 font-mono text-[10px]">
            <span className="opacity-50">{field.label}</span> {field.value}
          </p>
        ))}
        <div className="mt-2 h-1.5 w-full rounded-full bg-current opacity-15" />
        <div className="mt-1 h-1.5 w-2/3 rounded-full bg-current opacity-15" />
      </div>
      <span aria-hidden="true" className="font-mono text-fg-3">→</span>
      <dl className="overflow-hidden rounded-md border border-line font-mono text-[10px]">
        {fields.map((field, index) => (
          <div key={field.label} className={`step-${index + 2} flex justify-between gap-2 border-b border-line px-2 py-1.5 last:border-0`}>
            <dt className="text-fg-3">{field.label}</dt>
            <dd className="text-fg-1">{field.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
