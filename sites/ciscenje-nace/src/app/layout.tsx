import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { NextSteps } from "@spletne/next-steps";
import { submitRequest } from "@/app/next-steps/actions";
import { getContent } from "@/lib/content";
import { nextStepsOptions } from "@/lib/next-steps";
import "@/styles/globals.css";

const serif = localFont({
  src: "../assets/fonts/cormorant/cormorant-garamond-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--serif-latin",
  display: "swap",
});

const serifExtended = localFont({
  src: "../assets/fonts/cormorant/cormorant-garamond-latin-ext-wght-normal.woff2",
  weight: "300 700",
  variable: "--serif-extended",
  display: "swap",
  adjustFontFallback: false,
});

const sans = localFont({
  src: "../assets/fonts/dm-sans/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--sans-latin",
  display: "swap",
});

const sansExtended = localFont({
  src: "../assets/fonts/dm-sans/dm-sans-latin-ext-wght-normal.woff2",
  weight: "100 1000",
  variable: "--sans-extended",
  display: "swap",
  adjustFontFallback: false,
});

export const dynamic = "force-dynamic"; // content is fetched per request (cached by tag), never at build

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: { index: false, follow: false, nocache: true },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sl" className={`${serif.variable} ${serifExtended.variable} ${sans.variable} ${sansExtended.variable}`}>
      <body>
        {children}
        {/* Our fixed "next steps" block (delete / reserve), the same on every preview. Keep it last, after the footer. */}
        <NextSteps options={nextStepsOptions} submit={submitRequest} />
      </body>
    </html>
  );
}
