import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";

export function Services({ t }: { t: Content }) {
  const s = t.services;
  return (
    <section className="section" id={ANCHORS.services} data-section="services" aria-labelledby="services-h">
      <div className="wrap">
        <header className="section__head">
          <p className="eyebrow">{s.eyebrow}</p>
          <Title id="services-h" value={s.title} />
          <p className="lead">{s.intro}</p>
        </header>
        <div className="cards">
          {s.groups.map((g, i) => (
            <article className={`card card--${i % 2 === 0 ? "a" : "b"}`} key={g.name}>
              <h3>{g.name}</h3>
              <p className="card__lead">{g.lead}</p>
              <dl className="rows">
                {g.items.map((item) => (
                  <div className="rows__item" key={item.name}>
                    <dt>{item.name}</dt>
                    <dd>{item.body}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
