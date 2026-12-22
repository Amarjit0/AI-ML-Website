import { Badge, SampleChip } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Placeholder } from "@/components/ui/placeholder";

const typeScale = [
  { name: "Display", className: "text-display text-fg-1", sample: "Less busywork." },
  { name: "H2", className: "text-h2 text-fg-1", sample: "Real problems. Measurable results." },
  { name: "H3", className: "text-h3 text-fg-1", sample: "Workflow automation" },
  { name: "H4", className: "text-h4 text-fg-1", sample: "Your code and IP are yours." },
  { name: "Body large", className: "text-lg", sample: "We build software that takes repetitive work off your team." },
  { name: "Body", className: "text-body", sample: "Invoices, leads, support tickets and weekly reports." },
  { name: "Small", className: "text-sm text-fg-3", sample: "Shipped in weeks, fully owned by you." },
  { name: "Eyebrow", className: "font-mono text-eyebrow text-fg-3 uppercase", sample: "What we build" },
];

const textRoles = [
  { name: "fg-1: headings", className: "text-fg-1" },
  { name: "fg-2: body", className: "text-fg-2" },
  { name: "fg-3: muted", className: "text-fg-3" },
  { name: "link", className: "text-link" },
];

/** The same component set, rendered once per surface. */
export function Specimens() {
  return (
    <div className="space-y-16">
      <div className="space-y-4">
        <Eyebrow>Text roles</Eyebrow>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg">
          {textRoles.map((role) => (
            <li key={role.name} className={role.className}>
              {role.name}
            </li>
          ))}
          {/* fg-4 fails contrast as text, so it is only ever shown as a shape. */}
          <li className="flex items-center gap-2 text-fg-3">
            <span aria-hidden="true" className="size-4 rounded-sm bg-current text-fg-4" />
            fg-4: decoration only
          </li>
        </ul>
      </div>

      <div className="space-y-6">
        <Eyebrow>Type scale</Eyebrow>
        {typeScale.map((row) => (
          <div key={row.name} className="grid gap-2 border-b border-line-subtle pb-6 md:grid-cols-[8rem_1fr]">
            <span className="font-mono text-sm text-fg-3">{row.name}</span>
            <p className={row.className}>{row.sample}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <Eyebrow>Buttons</Eyebrow>
        <div className="flex flex-wrap items-center gap-4">
          <Button>Book a call</Button>
          <Button variant="secondary">See our work →</Button>
          <Button size="lg">Book a free strategy call</Button>
          <Button variant="secondary" size="lg">
            Email us
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <Eyebrow>Badges and chips</Eyebrow>
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="accent">New · Voice agents →</Badge>
          <Badge>Beta</Badge>
          <Badge>Logistics</Badge>
          <SampleChip />
          <Placeholder>Company name</Placeholder>
        </div>
      </div>

      <div className="space-y-4">
        <Eyebrow>Cards</Eyebrow>
        <div className="grid gap-4 md:grid-cols-3">
          {["Your code and IP are yours.", "Deploy in your cloud or ours.", "A human approves anything risky."].map(
            (title) => (
              <Card key={title}>
                <h3 className="text-h4">{title}</h3>
                <p className="mt-2 text-fg-3">Hover to see the border brighten and the spotlight follow.</p>
              </Card>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
