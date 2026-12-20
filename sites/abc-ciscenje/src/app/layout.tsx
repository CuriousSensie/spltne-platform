import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextSteps } from "@spletne/next-steps";
import { submitRequest } from "@/app/next-steps/actions";
import { getContent } from "@/lib/content";
import { nextStepsOptions } from "@/lib/next-steps";
import { fontClasses } from "@/lib/fonts";
import "./globals.css";

export const dynamic = "force-dynamic"; // content is fetched per request (cached by tag), never at build

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return {
    title: t.search.title,
    description: t.search.description,
    robots: { index: false, follow: false, nocache: true },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sl" className={fontClasses}>
      <body>
        {children}
        {/* Our fixed "next steps" block (delete / reserve), the same on every preview. Keep it last, after the footer. */}
        <NextSteps options={nextStepsOptions} submit={submitRequest} />
      </body>
    </html>
  );
}
