"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ServicesMenu } from "@/components/layout/services-menu";
import { ButtonLink } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/cn";
import { navLinks, siteConfig } from "@/lib/site-config";

const SCROLL_THRESHOLD_PX = 8;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const linkClass =
  "flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 font-ui text-fg-2 transition-colors duration-150 hover:text-fg-1 aria-[current=page]:text-fg-1";

export function Nav() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_THRESHOLD_PX,
    () => false,
  );

  return (
    <header className="sticky top-0 z-40 h-16">
      {/* The blur sits on its own layer: on the header it would trap the dropdown. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 border-b transition-colors duration-200",
          scrolled ? "border-line bg-canvas/80 backdrop-blur-md" : "border-transparent",
        )}
      />
      <div className="container-page relative flex h-full items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex min-h-11 items-center justify-self-start font-heading text-fg-1">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {navLinks.map((link) =>
              link.href === "/services" ? (
                <ServicesMenu key={link.href} />
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={linkClass}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 justify-self-end lg:flex">
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={linkClass}
          >
            Contact
          </Link>
          <ButtonLink href={siteConfig.bookingHref}>Book a call</ButtonLink>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
