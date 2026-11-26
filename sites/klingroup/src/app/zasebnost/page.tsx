import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.privacy.metaTitle, description: t.privacy.metaDescription };
}

export default async function PrivacyPage() {
  const t = await getContent();
  return <LegalPage page={t.privacy} nav={t.nav} />;
}
