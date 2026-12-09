import Image from "next/image";
import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { REFERENCE_LOGOS } from "@/lib/references";
import { Title } from "./Title";

/** Where we work, the registry fact, and the references the company itself lists (its claim). */
export function Area({ t }: { t: Content }) {
  const a = t.area;
  const r = t.references;
  return (
    <section className="section section--aqua" id={ANCHORS.area} data-section="area" aria-labelledby="area-h">
      <div className="wrap">
        <div className="area">
          <div className="area__copy">
            <p className="eyebrow">{a.eyebrow}</p>
            <Title id="area-h" value={a.title} />
            <p className="lead">{a.body}</p>
            {a.areas.length > 0 ? (
              <>
                {a.areasLabel ? <p className="area__label">{a.areasLabel}</p> : null}
                <ul className="places">
                  {a.areas.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
          <ul className="facts">
            {a.facts.map((fact) => (
              <li key={fact.label}>
                <p>{fact.label}</p>
                <h3>{fact.value}</h3>
              </li>
            ))}
          </ul>
        </div>
        {r.items.length > 0 ? (
          <div className="refs">
            <p className="refs__label">{r.label}</p>
            <ul className="refs__grid">
              {r.items.map((name, i) => {
                const logo = REFERENCE_LOGOS[i];
                return (
                  <li key={name}>
                    {logo ? <Image src={logo} alt={name} sizes="160px" loading="eager" /> : <span>{name}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
