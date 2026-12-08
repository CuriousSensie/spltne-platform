import { Area } from "@/components/Area";
import { Cta } from "@/components/Cta";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { getContent } from "@/lib/content";

/** Six sections: hero, services, how it works, where we work + about (with references), FAQ, contact. */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <Services t={t} />
      <Process t={t} />
      <Area t={t} />
      <Faq t={t} />
      <Cta t={t} />
    </>
  );
}
