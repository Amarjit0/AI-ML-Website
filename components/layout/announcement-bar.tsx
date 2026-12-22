"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { announcement } from "@/lib/site-config";

const STORAGE_KEY = "announcement-dismissed";

/**
 * Runs before first paint: hides a dismissed bar, and marks that JavaScript is on,
 * which lets scroll reveals start hidden without hiding content from non-JS visitors.
 */
export const bootScript = `document.documentElement.dataset.js="";try{if(localStorage.getItem("${STORAGE_KEY}")==="${announcement.id}")document.documentElement.dataset.announcement="dismissed"}catch{}`;

function dismiss() {
  document.documentElement.dataset.announcement = "dismissed";
  try {
    localStorage.setItem(STORAGE_KEY, announcement.id);
  } catch {
    // Storage can be blocked; the bar then stays hidden for this visit only.
  }
}

export function AnnouncementBar() {
  return (
    <aside
      data-announcement-bar
      aria-label="Announcement"
      className="relative z-50 h-9 border-b border-line-subtle bg-raised"
    >
      <div className="container-page flex h-full justify-center">
        {/* The pseudo-element grows the 36px bar's tap target to 44px. */}
        <Link
          href={announcement.href}
          className="relative mr-8 flex items-center gap-2 font-mono text-eyebrow tracking-normal text-fg-2 transition-colors duration-150 after:absolute after:inset-x-0 after:top-0 after:-bottom-[9px] hover:text-fg-1 sm:text-sm"
        >
          <span className="sm:hidden">{announcement.shortText}</span>
          <span className="hidden sm:inline">{announcement.text}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute top-1/2 right-1 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-fg-3 transition-colors duration-150 hover:text-fg-1"
      >
        <X aria-hidden="true" size={16} strokeWidth={1.5} />
      </button>
    </aside>
  );
}
