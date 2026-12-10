import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Lift } from "@/components/Lift";
import { Machine } from "@/components/Machine";
import { Services } from "@/components/Services";
import { Title } from "@/components/Title";
import { Why } from "@/components/Why";
import { getContent } from "@/lib/content";
import { ANCHORS } from "@/lib/site";

/** Six sections: hero, "Dvigalo" facade explorer (signature), services by customer, why us + references, machine rental, contact. */
export default async function Page() {
  const t = await getContent();
  return (
    <>
      <Hero t={t} />
      <section className="sec sec--pine sec--lift" id={ANCHORS.lift} data-section="lift" aria-labelledby="lift-h">
        <div className="wrap">
          <div className="sec__head">
            <p className="eyebrow eyebrow--lime">{t.lift.eyebrow}</p>
            <Title id="lift-h" value={t.lift.title} />
            <p className="lead">{t.lift.intro}</p>
          </div>
          <Lift e={t.lift} />
        </div>
      </section>
      <Services t={t} />
      <Why t={t} />
      <Machine t={t} />
      <Contact t={t} />
    </>
  );
}
