import type { Content } from "@/lib/types";
import { PinIcon } from "./Icons";
import { Title } from "./Title";

/** Who we are (registry facts) and where we work: two bases joined by a route line, plus the nationwide claim. */
export function Area({ t }: { t: Content }) {
  const a = t.area;
  return (
    <section className="section section--white" data-section="area" aria-labelledby="area-h">
      <div className="wrap area">
        <div className="area__copy">
          <p className="eyebrow">{a.eyebrow}</p>
          <Title id="area-h" value={a.title} />
          <p className="lead">{a.body}</p>
          <dl className="facts">
            {a.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="area__map">
          <p className="area__label">{a.locationsLabel}</p>
          <div className="route">
            {a.locations.map((l, i) => (
              <div key={l.city} className="route__stop">
                <span className={i === 0 ? "route__pin route__pin--a" : "route__pin"}><PinIcon width={22} height={22} /></span>
                <h3>{l.city}</h3>
                <p className="route__role">{l.role}</p>
                <p>{l.address}</p>
              </div>
            ))}
          </div>
          <p className="area__reach">{a.reach}</p>
          <p className="area__promise">{a.promise}</p>
        </div>
      </div>
    </section>
  );
}
