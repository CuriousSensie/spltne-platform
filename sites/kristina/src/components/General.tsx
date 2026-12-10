import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";

/** One-off and general cleaning: the second service line the weekly rhythm does not cover. */
export function General({ t }: { t: Content }) {
  const s = t.general;
  return (
    <section className="section section--tile" id={ANCHORS.general} data-section="general" aria-labelledby="general-h">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">{s.eyebrow}</p>
            <Title id="general-h" value={s.title} />
          </div>
          <p className="lead">{s.intro}</p>
        </div>
        <div className="general">
          {s.groups.map((g, i) => (
            <article key={g.name} className={`gcard gcard--${i + 1}`}>
              <h3>{g.name}</h3>
              <p>{g.lead}</p>
              <ul className="chips">
                {g.items.map((it) => (
                  <li key={it.name}>{it.name}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
