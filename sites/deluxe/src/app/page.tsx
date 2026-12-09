import { Bill } from "@/components/Bill";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Proof } from "@/components/Proof";
import { Rental } from "@/components/Rental";
import { Voices } from "@/components/Voices";
import { Why } from "@/components/Why";
import { getContent } from "@/lib/content";

/** Seven sections: hero, "Vaš račun" (signature), before/after, why Deluxe, machine rental (company-specific), testimonials, contact. */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <Bill t={t} />
      <Proof t={t} />
      <Why t={t} />
      <Rental t={t} />
      <Voices t={t} />
      <Contact t={t} />
    </>
  );
}
