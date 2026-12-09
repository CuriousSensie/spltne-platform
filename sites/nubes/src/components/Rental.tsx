import Image from "next/image";
import puzzi from "@/assets/puzzi.png";
import type { Content } from "@/lib/types";
import { Title } from "./Title";

/** Company-specific section: renting the extraction machine (the honest "do it yourself" option). */
export function Rental({ t }: { t: Content }) {
  const r = t.rental;
  return (
    <section className="section section--ink" data-section="rental" aria-labelledby="rental-h">
      <div className="wrap rental">
        <div className="rental__copy">
          <p className="eyebrow">{r.eyebrow}</p>
          <Title id="rental-h" value={r.title} />
          <p className="lead">{r.body}</p>
          <ul className="points">
            {r.points.map((pt) => (
              <li key={pt.name}>
                <strong>{pt.name}</strong>
                <span>{pt.body}</span>
              </li>
            ))}
          </ul>
          <p className="caution">{r.caution}</p>
        </div>
        <div className="rental__art">
          <div className="rental__disc">
            <Image src={puzzi} alt={r.photoAlt} sizes="(max-width: 900px) 80vw, 460px" />
          </div>
          <div className="ticket">
            <p className="ticket__label">{r.priceLabel}</p>
            <h3 className="ticket__price">{r.priceValue} <span>{r.priceNote}</span></h3>
          </div>
          <p className="rental__cap">{r.photoCaption}</p>
        </div>
      </div>
    </section>
  );
}
