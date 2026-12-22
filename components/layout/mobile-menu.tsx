"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/wordmark";
import { navLinks, services, siteConfig } from "@/lib/site-config";

const links = [...navLinks, { label: "Contact", href: "/contact" }];

const iconButton = "flex size-11 items-center justify-center rounded-full text-fg-1 hover:bg-wash";

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialogRef.current?.close();

  // The sheet has no place on desktop, so close it if the window grows.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
        className={iconButton}
      >
        <Menu aria-hidden="true" size={22} strokeWidth={1.5} />
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col bg-canvas text-fg-2 open:flex"
      >
        <div className="container-page flex h-16 shrink-0 items-center justify-between border-b border-line-subtle">
          <span className="font-heading text-fg-1">
            <Wordmark />
          </span>
          <button type="button" aria-label="Close menu" onClick={close} className={iconButton}>
            <X aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Mobile" className="container-page flex-1 overflow-y-auto py-4">
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-line-subtle last:border-0">
                <Link href={link.href} onClick={close} className="flex min-h-14 items-center text-h3 text-fg-1">
                  {link.label}
                </Link>
                {link.href === "/services" && (
                  <ul className="pb-3">
                    {services.map(({ slug, name, icon: Icon }) => (
                      <li key={slug}>
                        <Link
                          href={`/services#${slug}`}
                          onClick={close}
                          className="flex min-h-11 items-center gap-3 text-body"
                        >
                          <Icon aria-hidden="true" size={18} strokeWidth={1.5} className="text-accent" />
                          {name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-page shrink-0 border-t border-line-subtle pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <ButtonLink href={siteConfig.bookingHref} onClick={close} size="lg" className="w-full">
            Book a call
          </ButtonLink>
        </div>
      </dialog>
    </div>
  );
}
