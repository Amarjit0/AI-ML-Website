import Image from "next/image";
import { UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PlaceholderValue } from "@/components/ui/placeholder-value";
import { Reveal } from "@/components/ui/reveal";
import { founder, siteConfig } from "@/lib/site-config";

/** The person on the first call. TODO(content): fill in `founder` in lib/site-config.ts. */
function CallHost() {
  return (
    <div className="flex max-w-xl items-center gap-4 rounded-2xl border border-line bg-canvas/50 py-2 pr-5 pl-2 sm:rounded-full sm:pr-6 text-left backdrop-blur-md">
      {founder.photo ? (
        <Image
          src={founder.photo}
          alt=""
          width={56}
          height={56}
          className="size-14 shrink-0 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-14 shrink-0 items-center justify-center rounded-full border border-dashed border-line-strong text-fg-3"
        >
          <UserRound size={22} strokeWidth={1.5} />
        </span>
      )}
      <p className="flex flex-col gap-1 text-sm leading-snug">
        <span className="text-fg-1">
          Your call is with <PlaceholderValue value={founder.name} label="Founder name" />,{" "}
          <PlaceholderValue value={founder.role} label="Role" />
        </span>
        <span className="text-fg-3">
          <PlaceholderValue value={founder.bio} label="One line about you" />
          <span aria-hidden="true"> · </span>
          <span className="whitespace-nowrap">
            <PlaceholderValue value={siteConfig.location} label="City, Country" />
          </span>
        </span>
      </p>
    </div>
  );
}

export function FinalCta() {
  const emailHref = siteConfig.contactEmail ? `mailto:${siteConfig.contactEmail}` : "/contact";
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40">
      {/* Gradient glow rising from the bottom edge. */}
      <div
        aria-hidden="true"
        className="absolute -bottom-64 left-1/2 -z-10 h-[32rem] w-[72rem] max-w-[140vw] -translate-x-1/2 rounded-[50%] bg-(image:--signal-gradient) opacity-40 blur-[120px]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 hairlines [mask-image:linear-gradient(to_top,black,transparent)]" />
      <Reveal className="container-page flex flex-col items-center gap-8 text-center">
        <h2 id="cta-title" className="max-w-4xl text-display">
          Ready to take the <span className="font-accent">busywork</span> off your team?
        </h2>
        <p className="max-w-[60ch] text-lg">
          Bring the task that eats your week. In 30 minutes we&apos;ll pick what to automate first
          and tell you what it would take. Free, with no commitment.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={siteConfig.bookingHref} size="lg">
            Book a call
          </ButtonLink>
          <ButtonLink href={emailHref} variant="secondary" size="lg">
            Email us
          </ButtonLink>
        </div>
        <div className="mt-4">
          <CallHost />
        </div>
      </Reveal>
    </section>
  );
}
