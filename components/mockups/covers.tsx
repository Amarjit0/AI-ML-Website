import type { ComponentType } from "react";
import { Check, Phone, TriangleAlert } from "lucide-react";
import { LiveDot, MockWindow, MonoLabel } from "@/components/mockups/window";
import { cn } from "@/lib/cn";
import type { CoverKey } from "@/lib/work";

/** Static coded covers for case-study cards: light to render, sharp at any size. */

function Row({ cells, tone }: { cells: string[]; tone?: "ok" | "flag" }) {
  return (
    <div className="grid grid-cols-[1.4fr_1fr_1fr_auto] items-center gap-3 border-b border-line px-4 py-2 font-mono text-[11px] text-fg-2 last:border-0">
      {cells.map((cell, index) => (
        <span key={index} className={cn("truncate", index === 0 && "text-fg-1")}>{cell}</span>
      ))}
      {tone === "flag" ? (
        <TriangleAlert size={12} strokeWidth={1.5} className="text-warning" />
      ) : (
        <Check size={12} strokeWidth={1.5} className="text-success" />
      )}
    </div>
  );
}

function InvoicesCover() {
  return (
    <MockWindow title="Invoice intake" status={<MonoLabel>Today · 42</MonoLabel>}>
      <Row cells={["Northwind Supply", "INV-2041", "$1,840.00"]} />
      <Row cells={["Atlas Packaging", "INV-0917", "$612.40"]} />
      <Row cells={["Harbor Freight Co", "INV-5520", "$3,205.00"]} tone="flag" />
      <Row cells={["Greenline Office", "INV-1188", "$98.15"]} />
      <Row cells={["Summit Print", "INV-3302", "$420.00"]} />
    </MockWindow>
  );
}

function LeadsCover() {
  const leads = [
    { name: "Viewing request · 2 bed flat", time: "0m 48s", booked: true },
    { name: "Call · Rent question", time: "1m 05s", booked: false },
    { name: "Viewing request · Garden house", time: "1m 31s", booked: true },
    { name: "Message · Pets allowed?", time: "0m 22s", booked: false },
  ];
  return (
    <MockWindow title="Enquiries" status={<span className="flex items-center gap-2"><LiveDot /><MonoLabel>Live</MonoLabel></span>}>
      <ul>
        {leads.map((lead) => (
          <li key={lead.name} className="flex items-center gap-3 border-b border-line px-4 py-2.5 text-[12px] last:border-0">
            <Phone size={12} strokeWidth={1.5} className="shrink-0 text-fg-3" />
            <span className="truncate text-fg-1">{lead.name}</span>
            <span className="ml-auto shrink-0 font-mono text-[11px] text-fg-3">{lead.time}</span>
            {lead.booked && (
              <span className="shrink-0 rounded-full bg-accent-tint px-2 py-0.5 font-mono text-[10px] text-fg-1">Booked</span>
            )}
          </li>
        ))}
      </ul>
    </MockWindow>
  );
}

function SupportCover() {
  const tickets = [
    { topic: "Where is my order?", tag: "Answered", ok: true },
    { topic: "Change delivery address", tag: "Answered", ok: true },
    { topic: "Refund over $200", tag: "To agent", ok: false },
    { topic: "Item arrived damaged", tag: "Draft ready", ok: true },
  ];
  return (
    <MockWindow title="Support inbox" status={<MonoLabel>41% auto-resolved</MonoLabel>}>
      <ul>
        {tickets.map((ticket) => (
          <li key={ticket.topic} className="flex items-center gap-3 border-b border-line px-4 py-2.5 text-[12px] last:border-0">
            <span className={cn("size-1.5 shrink-0 rounded-full", ticket.ok ? "bg-success" : "bg-warning")} />
            <span className="truncate text-fg-1">{ticket.topic}</span>
            <span className="ml-auto shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-fg-3">
              {ticket.tag}
            </span>
          </li>
        ))}
      </ul>
    </MockWindow>
  );
}

function DashboardCover() {
  const bars = [64, 72, 58, 80, 76, 90, 84, 70, 88, 94];
  return (
    <MockWindow title="Operations · Today" status={<MonoLabel>Updated 2m ago</MonoLabel>}>
      <div className="grid grid-cols-3 gap-px bg-line">
        {[
          ["Orders", "1,284"],
          ["On time", "96.2%"],
          ["At risk", "7"],
        ].map(([label, value]) => (
          <div key={label} className="bg-raised px-4 py-3">
            <MonoLabel>{label}</MonoLabel>
            <p className="mt-1 font-mono text-body text-fg-1">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex h-24 items-end gap-1.5 border-t border-line px-4 pt-4 pb-3">
        {bars.map((height, index) => (
          <span key={index} style={{ height: `${height}%` }} className={cn("flex-1 rounded-t-sm", index === 7 ? "bg-warning" : "bg-line-strong")} />
        ))}
      </div>
    </MockWindow>
  );
}

const covers: Record<CoverKey, ComponentType> = {
  invoices: InvoicesCover,
  leads: LeadsCover,
  support: SupportCover,
  dashboard: DashboardCover,
};

/** 16:10 cover: a coded UI floating on a dark, faintly lined stage. */
export function CaseStudyCover({ cover }: { cover: CoverKey }) {
  const Cover = covers[cover];
  return (
    <div aria-hidden="true" className="surface-dark relative isolate flex aspect-[16/10] items-center justify-center overflow-hidden rounded-lg bg-surface px-[8%]">
      <div className="absolute inset-0 -z-10 hairlines [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute -bottom-1/2 left-1/2 -z-10 h-3/4 w-3/4 -translate-x-1/2 rounded-full bg-accent opacity-15 blur-[80px]" />
      <div className="w-full transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:scale-[1.02]">
        <Cover />
      </div>
    </div>
  );
}
