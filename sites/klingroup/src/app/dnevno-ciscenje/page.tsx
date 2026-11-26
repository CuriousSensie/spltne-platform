import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.daily.metaTitle, description: t.daily.metaDescription };
}

export default async function DailyPage() {
  const t = await getContent();
  return <ServicePage page={t.daily} t={t} />;
}
