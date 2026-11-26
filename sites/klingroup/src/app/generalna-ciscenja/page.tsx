import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.general.metaTitle, description: t.general.metaDescription };
}

export default async function GeneralPage() {
  const t = await getContent();
  return <ServicePage page={t.general} t={t} />;
}
