import { Contact } from "@/components/Contact";
import { General } from "@/components/General";
import { Hero } from "@/components/Hero";
import { WeekSection } from "@/components/WeekSection";
import { Where } from "@/components/Where";
import { Why } from "@/components/Why";
import { getContent } from "@/lib/content";

/** Six sections: hero, "Vaš teden s Kristino" (signature), general cleaning, why Kristina, where we are, contact. */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <WeekSection t={t} />
      <General t={t} />
      <Why t={t} />
      <Where t={t} />
      <Contact t={t} />
    </>
  );
}
