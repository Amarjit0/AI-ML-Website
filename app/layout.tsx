import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { Assistant } from "@/components/assistant/assistant";
import { AnnouncementBar, bootScript } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { Nav } from "@/components/layout/nav";
import { RevealObserver } from "@/components/layout/reveal-observer";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

// A calm, slightly humanist sans for everything, with a serif italic kept for single accent words.
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.displayName} · AI agents, automations and custom software`,
    template: `%s · ${siteConfig.displayName}`,
  },
  description: siteConfig.positioning,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only rounded-full bg-inverse font-ui text-on-inverse focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:px-5 focus:py-3"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Assistant />
        <RevealObserver />
      </body>
    </html>
  );
}
