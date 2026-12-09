import type { Content } from "@/lib/types";
import { ICONS, isIconKey } from "./Icons";
import { Title } from "./Title";

/** Price list: the company's informative list, laid out as receipt cards with dotted leaders. */
export function Prices({ t }: { t: Content }) {
  const p = t.prices;
  return (
    <section className="section section--white" data-section="prices" aria-labelledby="prices-h">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">{p.eyebrow}</p>
            <Title id="prices-h" value={p.title} />
          </div>
          <p className="lead">{p.intro}</p>
        </div>
        <div className="menu">
          {p.groups.map((g, gi) => {
            const Icon = isIconKey(g.icon) ? ICONS[g.icon] : ICONS.sofa;
            return (
              <article key={g.name} className={`tab tab--${["sky", "grape", "leaf", "tang", "sky", "cocoa"][gi % 6]}`}>
                <header className="tab__head">
                  <span className="tab__icon"><Icon width={26} height={26} /></span>
                  <div>
                    <h3>{g.name}</h3>
                    <p>{g.lead}</p>
                  </div>
                </header>
                <ul className="tab__rows">
                  {g.rows.map((r) => (
                    <li key={r.name}>
                      <span className="tab__name">{r.name}</span>
                      <i className="tab__dots" aria-hidden="true" />
                      <strong className="tab__price">{r.price}</strong>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="menu__note">{p.note}</p>
      </div>
    </section>
  );
}
