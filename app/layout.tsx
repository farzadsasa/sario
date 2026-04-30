/**
 * layout.tsx — Root layout for the Data Relay app.
 *
 * This is the outermost shell rendered on every route.
 * It loads the Geist font family (sans + mono) via next/font/google,
 * applies them as CSS variables, and wraps all pages in a full-height
 * flex column so footers can be pushed to the bottom.
 *
 * Metadata (title / description) is exported here so it applies
 * site-wide. Override per-page by exporting `metadata` from any
 * page.tsx file.
 */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/* ── Fonts ──────────────────────────────────────────────────────────── */

/**
 * Geist Sans — primary display font.
 * Exposed as --font-geist-sans CSS variable consumed by globals.css.
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/**
 * Geist Mono — monospace font used in code snippets and the relay UI.
 * Exposed as --font-geist-mono CSS variable.
 */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* ── Metadata ───────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: "Data Relay",
  description: "Lightweight Next.js proxy — forwards /ingest/* to the upstream collector.",
};

/* ── Layout component ───────────────────────────────────────────────── */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /*
     * Font variables are applied to <html> so they cascade to every element.
     * h-full ensures the body can grow to fill the viewport height.
     * antialiased smooths font rendering on high-DPI screens.
     */
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/*
       * min-h-full + flex col lets the footer in page.tsx sit at the bottom
       * even when content is shorter than the viewport.
       */}
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
