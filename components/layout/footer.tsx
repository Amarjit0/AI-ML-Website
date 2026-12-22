import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Placeholder } from "@/components/ui/placeholder";
import { Wordmark } from "@/components/ui/wordmark";
import { footerColumns, siteConfig } from "@/lib/site-config";

const socialLabels = { linkedin: "LinkedIn", x: "X", github: "GitHub" } as const;

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center transition-colors duration-150 hover:text-fg-1";

export function Footer() {
  return (
    <footer className="border-t border-line-subtle">
      <div className="container-page py-16 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <p className="text-h2 text-fg-1">
              <Wordmark />
            </p>
            <p className="text-lg">{siteConfig.positioning}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <ButtonLink href={siteConfig.bookingHref}>Book a call</ButtonLink>
            <p className="flex items-center gap-2 text-sm text-fg-3">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-success" />
              <span>
                Booking new projects for {siteConfig.bookingMonth || <Placeholder>month</Placeholder>}
              </span>
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line-subtle pt-12 md:grid-cols-3 lg:grid-cols-5"
        >
          {footerColumns.map((column) => (
            <div key={column.title}>
              <Eyebrow>{column.title}</Eyebrow>
              <ul className="mt-3 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-12 flex flex-col gap-4 border-t border-line-subtle pt-8 font-mono text-sm text-fg-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} <Wordmark />
            </p>
            {/* TODO(content): company registration, in lib/site-config.ts. */}
            <p className="text-xs">
              {siteConfig.registration || <Placeholder>Company registration no.</Placeholder>}
            </p>
          </div>
          <p>
            {siteConfig.contactEmail ? (
              <a href={`mailto:${siteConfig.contactEmail}`} className={linkClass}>
                {siteConfig.contactEmail}
              </a>
            ) : (
              <Placeholder>Contact email</Placeholder>
            )}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {Object.entries(socialLabels).map(([key, label]) => {
              const href = siteConfig.social[key as keyof typeof socialLabels];
              return (
                <li key={key}>
                  {href ? (
                    <a href={href} className={linkClass}>
                      {label}
                    </a>
                  ) : (
                    <Placeholder>{label}</Placeholder>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
