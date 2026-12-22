import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

export function FinalCta() {
  const emailHref = siteConfig.contactEmail ? `mailto:${siteConfig.contactEmail}` : "/contact";
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-44">
      {/* Gradient glow rising from the bottom edge. */}
      <div
        aria-hidden="true"
        className="absolute -bottom-64 left-1/2 -z-10 h-[32rem] w-[72rem] max-w-[140vw] -translate-x-1/2 rounded-[50%] bg-(image:--signal-gradient) opacity-40 blur-[120px]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 hairlines [mask-image:linear-gradient(to_top,black,transparent)]" />
      <Reveal className="container-page flex flex-col items-center gap-8 text-center">
        <h2 id="cta-title" className="max-w-4xl text-display">
          Ready to take the busywork off your team?
        </h2>
        <p className="text-lg">
          Tell us about the task that eats your week. In 30 minutes we&apos;ll show you what it would
          take to automate it, free.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={siteConfig.bookingHref} size="lg">
            Book a call
          </ButtonLink>
          <ButtonLink href={emailHref} variant="secondary" size="lg">
            Email us
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
