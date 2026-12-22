import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MarblePanel } from "@/components/ui/marble-panel";
import { Specimens } from "./specimens";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const swatchGroups = [
  { title: "Dark canvas", tokens: ["bg-0", "bg-1", "bg-2", "bg-3"] },
  { title: "Dark borders", tokens: ["border-subtle", "border", "border-strong"] },
  { title: "Dark text", tokens: ["text-1", "text-2", "text-3", "text-4"] },
  { title: "Marble", tokens: ["marble-0", "marble-1", "marble-2", "sand-line"] },
  { title: "Ink", tokens: ["ink-1", "ink-2", "ink-3"] },
  { title: "Accent", tokens: ["accent", "accent-hover", "accent-tint", "accent-ink", "signal-gradient"] },
  { title: "Status (mockups)", tokens: ["success", "warning", "danger"] },
];

export default function StyleguidePage() {
  // Development tool only; production builds serve a 404 here.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <>
      <div className="container-page py-20">
        <h1 className="text-h2">Styleguide</h1>

        <div className="mt-12 mb-20 space-y-8">
          {swatchGroups.map((group) => (
            <div key={group.title}>
              <Eyebrow>{group.title}</Eyebrow>
              <ul className="mt-3 flex flex-wrap gap-3">
                {group.tokens.map((token) => (
                  <li key={token} className="w-32">
                    <div
                      className="h-16 rounded-md border border-line-strong"
                      style={{ background: `var(--${token})` }}
                    />
                    <span className="mt-1 block font-mono text-sm text-fg-3">{token}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="mb-10 text-h3">Dark surface</h2>
        <Specimens />
      </div>

      <MarblePanel className="mb-4 py-20">
        <div className="container-page">
          <h2 className="mb-10 text-h3">Marble surface</h2>
          <Specimens />
        </div>
      </MarblePanel>
    </>
  );
}
