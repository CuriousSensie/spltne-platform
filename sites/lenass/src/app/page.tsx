import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Trust } from "@/components/Trust";
import { Ura } from "@/components/Ura";
import { Work } from "@/components/Work";
import { getContent } from "@/lib/content";

/** Six sections: hero, cleaning-hours dial (signature), services, real work, trust, contact + where we work. */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <Ura t={t} />
      <Services t={t} />
      <Work t={t} />
      <Trust t={t} />
      <Contact t={t} />
    </>
  );
}
