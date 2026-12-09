import { Area } from "@/components/Area";
import { Cta } from "@/components/Cta";
import { Explorer } from "@/components/Explorer";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Title } from "@/components/Title";
import { Why } from "@/components/Why";
import { getContent } from "@/lib/content";
import { ANCHORS } from "@/lib/site";

/** Six sections: hero, "from roof to floor" explorer (signature), why NČS, where we work, FAQ, contact. */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <section className="section section--blueprint" id={ANCHORS.explorer} data-section="explorer" aria-labelledby="ex-h">
        <div className="wrap">
          <div className="ex__head">
            <p className="eyebrow">{t.explorer.eyebrow}</p>
            <Title id="ex-h" value={t.explorer.title} />
            <p className="lead">{t.explorer.intro}</p>
          </div>
          <Explorer e={t.explorer} />
        </div>
      </section>
      <Why t={t} />
      <Area t={t} />
      <Faq t={t} />
      <Cta t={t} />
    </>
  );
}
