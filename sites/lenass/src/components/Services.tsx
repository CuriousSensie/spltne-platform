import type { Content } from "@/lib/types";
import { ArcMark, TickIcon } from "./Icons";
import { Title } from "./Title";

/** Three service groups in the company's own task wording. */
export function Services({ t }: { t: Content }) {
  const s = t.services;
  return (
    <section className="services" data-section="storitve" aria-labelledby="storitve-h">
      <div className="wrap">
        <header className="sechead">
          <p className="eyebrow">
            <ArcMark />
            {s.eyebrow}
          </p>
          <Title id="storitve-h" value={s.title} />
          <p className="lead">{s.intro}</p>
        </header>
        <div className="svc-grid">
          {s.groups.map((g, i) => (
            <article key={g.name} className="svc">
              <span className="svc__no" aria-hidden="true">{i + 1}</span>
              <h3>{g.name}</h3>
              <p className="svc__lead">{g.lead}</p>
              <ul>
                {g.items.map((item) => (
                  <li key={item.name}>
                    <span className="svc__tick"><TickIcon /></span>
                    <span>
                      <strong>{item.name}</strong> {item.body}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
