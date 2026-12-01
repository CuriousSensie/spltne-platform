import type { CSSProperties } from "react";
import { ArrowIcon } from "@/components/icons";
import { SectionHead } from "@/components/SectionHead";
import { AREA_HREFS } from "@/data/site";
import type { Content } from "@/lib/types";

/** The four business lines as one editorial index: the whole row is the link. */
export function AreasIndex({ areas }: { areas: Content["areas"] }) {
  return (
    <section id="storitve" className="s s--paper areas" aria-labelledby="areas-title">
      <div className="container">
        <SectionHead id="areas-title" eyebrow={areas.eyebrow} title={areas.title} lead={areas.lead} />
        <ul className="areas__list" role="list">
          {areas.items.map((item, i) => (
            <li key={item.name} className="rv" style={{ "--d": `${i * 60}ms` } as CSSProperties}>
              <a className="areas__row" href={AREA_HREFS[i] ?? AREA_HREFS[0]}>
                <span className="areas__n">{item.n}</span>
                <span className="areas__name h3">{item.name}</span>
                <span className="areas__sum">{item.summary}</span>
                <span className="areas__open">
                  {areas.open}
                  <ArrowIcon />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
