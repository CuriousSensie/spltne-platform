import { Checklist } from "@/components/Checklist";
import { Rhythm } from "@/components/Rhythm";
import { SectionHead } from "@/components/SectionHead";
import type { Content } from "@/lib/types";

export function Prostori({ prostori }: { prostori: Content["prostori"] }) {
  return (
    <section id="prostori" className="s s--white prostori" aria-labelledby="prostori-title">
      <div className="container">
        <SectionHead id="prostori-title" eyebrow={prostori.eyebrow} dim={prostori.dim} title={prostori.title} lead={prostori.lead} />
        <div className="prostori__grid">
          <dl className="special">
            {prostori.special.map((s) => (
              <div key={s.name} className="special__item rv">
                <dt className="h3">{s.name}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
          <Rhythm prostori={prostori} />
        </div>
        <Checklist general={prostori.general} />
      </div>
    </section>
  );
}
