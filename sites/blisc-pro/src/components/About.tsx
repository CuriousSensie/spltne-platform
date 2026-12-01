import { Eyebrow } from "@/components/Eyebrow";
import { PrinciplesList } from "@/components/PrinciplesList";
import { RoofOrnament } from "@/components/RoofOrnament";
import { Title } from "@/components/Title";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** Who is behind it: an inset lacquer panel. */
export function About({ t, brand }: { t: Content["about"]; brand: Content["brand"] }) {
  return (
    <section id={ANCHORS.company} className="about-wrap" aria-labelledby="about-title">
      <div className="about" data-surface="navy">
        <RoofOrnament className="about__roof" />
        <div className="about__left">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="about-title" className="h2" data-reveal>
            <Title t={t.title} />
          </h2>
          <p className="lead" data-reveal>
            {t.body}
          </p>
          <p className="about__owner" data-reveal>
            {t.owner}
          </p>
          {t.teamLine ? (
            <p className="about__line" data-reveal>
              {t.teamLine}
            </p>
          ) : null}
          {brand.since ? (
            <p className="about__line" data-reveal>
              {brand.since}
            </p>
          ) : null}
        </div>
        <div className="about__right">
          <h3 className="about__heading" data-reveal>
            {t.principlesHeading}
          </h3>
          <PrinciplesList items={t.principles} />
        </div>
      </div>
    </section>
  );
}
