import type { Content } from "@/lib/types";
import { CheckIcon } from "./Icons";
import { Title } from "./Title";

/** Services grouped by who buys them: upravniki, companies and institutions, owners after construction. */
export function Services({ t }: { t: Content }) {
  const s = t.services;
  return (
    <section className="sec sec--paper" id="za-koga" data-section="services" aria-labelledby="sv-h">
      <div className="wrap">
        <div className="sec__head">
          <p className="eyebrow">{s.eyebrow}</p>
          <Title id="sv-h" value={s.title} />
          <p className="lead">{s.intro}</p>
        </div>
        <div className="sv">
          {s.groups.map((g, gi) => (
            <article className="sv__card" key={g.name}>
              <span className="sv__n" aria-hidden="true">{String(gi + 1).padStart(2, "0")}</span>
              <h3>{g.name}</h3>
              <p className="sv__lead">{g.lead}</p>
              <ul>
                {g.items.map((it) => (
                  <li key={it.name}>
                    <CheckIcon />
                    <span>
                      <strong>{it.name}</strong>
                      {it.body}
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
