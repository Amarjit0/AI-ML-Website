import { Reveal } from "@/components/ui/reveal";

const Key = ({ children }: { children: string }) => (
  <span className="scroll-brighten text-fg-1">{children}</span>
);

export function Problem() {
  return (
    <section aria-label="The problem we solve" className="section-y-tight">
      <Reveal className="container-page">
        <p className="mx-auto max-w-4xl text-center text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.25] font-heading tracking-[-0.02em] text-balance text-fg-3">
          <Key>Copy-pasting between tools</Key>. <Key>Reports built by hand</Key>.{" "}
          <Key>Leads that go cold</Key>. We find where your team&apos;s hours go and{" "}
          <Key>build the software that gets them back.</Key>
        </p>
      </Reveal>
    </section>
  );
}
