import { Area } from "@/components/Area";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Plan } from "@/components/Plan";
import { Why } from "@/components/Why";
import { getContent } from "@/lib/content";

/** Six sections: hero, cleaning plan (signature), why Suprima, where we work + references, FAQ, contact. */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <Plan t={t} />
      <Why t={t} />
      <Area t={t} />
      <Faq t={t} />
      <Cta t={t} />
    </>
  );
}
