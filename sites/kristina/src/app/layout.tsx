import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextSteps } from "@spletne/next-steps";
import { submitRequest } from "@/app/next-steps/actions";
import { getContent } from "@/lib/content";
import { nextStepsOptions } from "@/lib/next-steps";
import { fontVariables } from "@/lib/fonts";
import { ANCHORS } from "@/lib/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "@/styles/globals.css";

export const dynamic = "force-dynamic"; // content is fetched per request (cached by tag), never at build

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return {
    title: t.snippet.title,
    description: t.snippet.description,
    robots: { index: false, follow: false, nocache: true },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const t = await getContent();
  return (
    <html lang="sl" className={fontVariables}>
      <body>
        <a className="skip" href={`#${ANCHORS.main}`}>{t.brand.skip}</a>
        <Header t={t} />
        <main id={ANCHORS.main} tabIndex={-1}>{children}</main>
        <Footer t={t} />
        {/* Our fixed "next steps" block (delete / reserve), the same on every preview. Keep it last, after the footer. */}
        <NextSteps options={nextStepsOptions} submit={submitRequest} />
      </body>
    </html>
  );
}
