import Link from "next/link";
import type { ReactNode } from "react";

// Only paths the site actually has become links.
const PATH = /(\/(?:services|work|about|contact|privacy)(?:#[a-z0-9-]+)?)(?=[\s.,;:!?)]|$)/g;

function linkify(text: string, onNavigate?: () => void): ReactNode[] {
  return text.split(PATH).map((part, index) =>
    index % 2 === 1 ? (
      <Link key={index} href={part} onClick={onNavigate} className="text-link underline decoration-line-strong underline-offset-4 hover:text-link-hover">
        {part}
      </Link>
    ) : (
      part
    ),
  );
}

/** Renders a reply: paragraphs, "- " lists and links to site pages. */
export function MessageText({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  const blocks: Array<{ type: "p"; text: string } | { type: "ul"; items: string[] }> = [];
  for (const line of text.split("\n")) {
    const item = /^\s*[-•]\s+(.*)$/.exec(line);
    const last = blocks.at(-1);
    if (item) {
      if (last?.type === "ul") last.items.push(item[1] ?? "");
      else blocks.push({ type: "ul", items: [item[1] ?? ""] });
    } else if (line.trim()) {
      blocks.push({ type: "p", text: line });
    }
  }

  return (
    <div className="space-y-2">
      {blocks.map((block, index) =>
        block.type === "p" ? (
          <p key={index}>{linkify(block.text, onNavigate)}</p>
        ) : (
          <ul key={index} className="space-y-1">
            {block.items.map((entry, itemIndex) => (
              <li key={itemIndex} className="flex gap-2">
                <span aria-hidden="true" className="mt-[0.7em] size-1 shrink-0 rounded-full bg-fg-3" />
                <span>{linkify(entry, onNavigate)}</span>
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}
