import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextSteps } from "@spletne/next-steps";
import { submitRequest } from "@/app/next-steps/actions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollHairline } from "@/components/ScrollHairline";
import { getContent } from "@/lib/content";
import { fontVariables } from "@/lib/fonts";
import { nextStepsOptions } from "@/lib/next-steps";
import { ANCHORS } from "@/lib/site";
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
      <body id={ANCHORS.top}>
        <ScrollHairline />
        <a className="skip-link" href={`#${ANCHORS.main}`}>
          {t.nav.skip}
        </a>
        <Header nav={t.nav} contact={t.contact} brand={t.brand} />
        <main id={ANCHORS.main}>{children}</main>
        <Footer t={t} />
        {/* Our fixed "next steps" block (delete / reserve), the same on every preview. Keep it last, after the footer. */}
        <NextSteps options={nextStepsOptions} submit={submitRequest} />
        <MobileBar nav={t.nav} phoneTel={t.contact.phoneTel} />
        <RevealObserver />
      </body>
    </html>
  );
}
