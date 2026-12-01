import { Hero } from "@/components/Hero";
import { getContent } from "@/lib/content";

export default async function Page() {
  const t = await getContent();
  return <Hero t={t} />;
}
