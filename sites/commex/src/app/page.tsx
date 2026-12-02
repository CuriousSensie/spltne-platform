import { AreasIndex } from "@/components/AreasIndex";
import { ContactSplit } from "@/components/ContactSplit";
import { Doseg } from "@/components/Doseg";
import { Equipment } from "@/components/Equipment";
import { FloorEntries } from "@/components/FloorEntries";
import { Hero } from "@/components/Hero";
import { Jobs } from "@/components/Jobs";
import { Podjetje } from "@/components/Podjetje";
import { ProofStrip } from "@/components/ProofStrip";
import { Prostori } from "@/components/Prostori";
import { References } from "@/components/References";
import { getContent } from "@/lib/content";
import { typographic } from "@/lib/typo";

export default async function Page() {
  const t = typographic(await getContent());
  return (
    <>
      <Hero t={t} />
      <ProofStrip proof={t.proof} />
      <AreasIndex areas={t.areas} />
      <Prostori prostori={t.prostori} />
      <FloorEntries tla={t.tla} plateLabel={t.hero.plateLabel} />
      <Doseg doseg={t.doseg} plateLabel={t.hero.plateLabel} />
      <Equipment t={t} />
      <References reference={t.reference} />
      <Podjetje podjetje={t.podjetje} plaqueAlt={t.proof.plaqueAlt} />
      <Jobs t={t} />
      <ContactSplit t={t} />
    </>
  );
}
