import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Spaces } from "@/components/Spaces";
import { getContent } from "@/lib/content";

export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <Services t={t.services} />
      <Spaces t={t.spaces} />
    </>
  );
}
