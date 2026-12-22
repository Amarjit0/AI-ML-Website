"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { ChevronDown } from "lucide-react";
import { SampleChip } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import { featuredCaseStudy, services } from "@/lib/site-config";

const HOVER_CLOSE_DELAY_MS = 150;

export function ServicesMenu() {
  const pathname = usePathname();
  // Storing the page the menu was opened on closes it on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const panelId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number>(undefined);
  const openedByHover = useRef(false);

  const close = () => setOpenOn(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
      setOpenOn(null);
    }
    function onPointerDown(event: globalThis.PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpenOn(null);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  function onPointerEnter(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (!open) openedByHover.current = true;
    setOpenOn(pathname);
  }

  function onPointerLeave(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    closeTimer.current = window.setTimeout(close, HOVER_CLOSE_DELAY_MS);
  }

  function onClick() {
    // A click straight after hovering should keep the menu open, not toggle it shut.
    if (open && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    setOpenOn(open ? null : pathname);
  }

  function onBlur(event: FocusEvent) {
    // A null target is a click on something unfocusable, handled by onPointerDown.
    if (event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) close();
  }

  return (
    <li ref={rootRef} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onClick}
        className="flex min-h-11 items-center gap-1 rounded-full px-3 font-ui text-fg-2 transition-colors duration-150 hover:text-fg-1 aria-expanded:text-fg-1"
      >
        Services
        <ChevronDown
          aria-hidden="true"
          size={14}
          strokeWidth={1.5}
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 grid w-[min(58rem,calc(100vw-2rem))] -translate-x-1/2 grid-cols-[1fr_17rem] gap-2 rounded-xl border border-line bg-raised p-2 transition-[opacity,translate] duration-200 ease-out-quart starting:-translate-y-1 starting:opacity-0"
      >
        <ul className="grid grid-cols-2 gap-1">
          {services.map(({ slug, name, summary, icon: Icon }) => (
            <li key={slug}>
              <Link
                href={`/services#${slug}`}
                onClick={close}
                className="flex h-full gap-3 rounded-lg p-3 transition-colors duration-150 hover:bg-wash"
              >
                <Icon aria-hidden="true" size={20} strokeWidth={1.5} className="shrink-0 text-accent" />
                <span>
                  <span className="block font-ui text-fg-1">{name}</span>
                  <span className="block text-sm text-fg-3">{summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={featuredCaseStudy.href} onClick={close} className="rounded-lg">
          <Card className="flex h-full flex-col gap-3 p-5">
            <div className="flex items-center justify-between gap-2">
              <Eyebrow>Featured work</Eyebrow>
              {featuredCaseStudy.sample && <SampleChip />}
            </div>
            <p className="text-h4 text-fg-1">{featuredCaseStudy.headline}</p>
            <p className="text-sm text-fg-3">{featuredCaseStudy.industry}</p>
            <p className="mt-auto text-sm font-ui text-link">Read case study →</p>
          </Card>
        </Link>
      </div>
    </li>
  );
}
