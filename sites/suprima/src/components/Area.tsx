import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { REFERENCE_LOGOS } from "@/lib/references";
import { PinIcon } from "./Icons";
import { Title } from "./Title";

/** Where we work + about us, with the client's own reference logos (names zipped by index with the files). */
export function Area({ t }: { t: Content }) {
  const a = t.area;
  const logos: { name: string; src: StaticImageData }[] = t.references.items
    .map((name, i) => ({ name, src: REFERENCE_LOGOS[i] }))
    .filter((l): l is { name: string; src: StaticImageData } => l.src !== undefined);
  return (
    <section className="section section--tint" id={ANCHORS.area} data-section="area" aria-labelledby="area-h">
      <div className="wrap area">
        <div className="area__copy">
          <p className="eyebrow">{a.eyebrow}</p>
          <Title id="area-h" value={a.title} />
          <p className="lead">{a.body}</p>
          <p className="chips-label">{a.areasLabel}</p>
          <ul className="chips">
            {a.areas.map((place) => (
              <li key={place}>
                <PinIcon />
                {place}
              </li>
            ))}
          </ul>
          <dl className="facts">
            {a.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {logos.length > 0 ? (
          <div className="refs">
            <p className="refs__label">{t.references.label}</p>
            <ul className="refs__grid">
              {logos.map((l) => (
                <li key={l.name}>
                  <Image src={l.src} alt={l.name} sizes="140px" />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
