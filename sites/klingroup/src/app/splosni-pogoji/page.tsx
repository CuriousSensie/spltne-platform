import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.terms.metaTitle, description: t.terms.metaDescription };
}

export default async function TermsPage() {
  const t = await getContent();
  return <LegalPage page={t.terms} nav={t.nav} />;
}
