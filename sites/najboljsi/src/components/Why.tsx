import Image from "next/image";
import type { StaticImageData } from "next/image";
import foam from "@/assets/delo-pena.jpg";
import scraper from "@/assets/delo-spahtla.jpg";
import coating from "@/assets/delo-premaz.jpg";
import warehouse from "@/assets/delo-skladisce.jpg";
import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Drip, Sparkle } from "./Icons";
import { Title } from "./Title";

/** Photos in the order of `content.why.work`. Real phone shots from the company's own gallery. */
const WORK: StaticImageData[] = [foam, scraper, coating, warehouse];

/** Why NČS: pillars, the five reviews verbatim, real work photos. Proof instead of the word in the name. */
export function Why({ t }: { t: Content }) {
  const w = t.why;
  const [lead, ...rest] = w.reviews;
  return (
    <section className="section section--ink why" id={ANCHORS.why} data-section="why" aria-labelledby="why-h">
      <div className="wrap why__grid">
        <div className="why__main">
          <p className="eyebrow">{w.eyebrow}</p>
          <Title id="why-h" value={w.title} />
          <p className="lead">{w.body}</p>
          <ul className="pillars">
            {w.items.map((p) => (
              <li key={p.name}>
                <Sparkle className="spark" />
                <h3>{p.name}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <aside className="reviews" aria-label={w.reviewsLabel}>
          <p className="reviews__label">{w.reviewsLabel}</p>
          {lead ? (
            <figure className="review review--lead">
              <blockquote>{lead.quote}</blockquote>
              <figcaption>{lead.who} · {lead.when}</figcaption>
            </figure>
          ) : null}
          <ul className="review__rest">
            {rest.map((r) => (
              <li key={r.who} className="review">
                <q>{r.quote}</q>
                <span>{r.who} · {r.when}</span>
              </li>
            ))}
          </ul>
          <p className="reviews__note">{w.reviewsNote}</p>
        </aside>
      </div>
      <div className="wrap work">
        <p className="work__label">{w.workLabel}</p>
        <ul className="work__row">
          {w.work.map((p, i) => {
            const img = WORK[i];
            return img ? (
              <li key={p.caption}>
                <Image src={img} alt={p.alt} sizes="(max-width: 900px) 46vw, 280px" />
                <span>{p.caption}</span>
              </li>
            ) : null;
          })}
        </ul>
      </div>
      <Drip className="why__drip" />
    </section>
  );
}
