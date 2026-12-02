import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { RevealObserver } from "@/components/RevealObserver";
import { NextSteps } from "@spletne/next-steps";
import { submitRequest } from "@/app/next-steps/actions";
import { nextStepsOptions } from "@/lib/next-steps";
import { getContent } from "@/lib/content";
import { fontVariables } from "@/lib/fonts";
import "@/styles/globals.css";

export const dynamic = "force-dynamic"; // content is fetched per request (cached by tag), never at build

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: { index: false, follow: false, nocache: true },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const t = await getContent();
  return (
    <html lang="sl" className={fontVariables}>
      <body>
        <a className="skip-link" href="#main">
          {t.nav.skip}
        </a>
        <Header nav={t.nav} contact={t.contact} brand={t.brand} />
        <main id="main">{children}</main>
        <Footer t={t} />
        <MobileBar nav={t.nav} contact={t.contact} />
        {/* Our fixed "next steps" block (delete / reserve), the same on every preview. Keep it last, after the footer. */}
        <NextSteps options={nextStepsOptions} submit={submitRequest} />
        <RevealObserver />
      </body>
    </html>
  );
}
