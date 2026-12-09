import { Area } from "@/components/Area";
import { Cta } from "@/components/Cta";
import { Hero } from "@/components/Hero";
import { Prices } from "@/components/Prices";
import { Process } from "@/components/Process";
import { Rental } from "@/components/Rental";
import { Voices } from "@/components/Voices";
import { getContent } from "@/lib/content";

/** Seven sections: hero with before/after slider, price list, process, voices, machine rental, who/where, contact. */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <Prices t={t} />
      <Process t={t} />
      <Voices t={t} />
      <Rental t={t} />
      <Area t={t} />
      <Cta t={t} />
    </>
  );
}
