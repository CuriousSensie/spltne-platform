import Image from "next/image";
import boomWide from "@/assets/photo/boom-wide.jpg";
import { REFERENCE_LOGOS } from "@/lib/references";
import type { Content } from "@/lib/types";
import { Title } from "./Title";

/** Why this company (company's own claims) plus the slim reference wall (company's list, with its permission pending). */
export function Why({ t }: { t: Content }) {
  const w = t.why;
  return (
    <section className="sec sec--sand" id="zakaj" data-section="why" aria-labelledby="why-h">
      <div className="wrap">
        <div className="why">
          <figure className="why__photo">
            <Image src={boomWide} alt={w.photoAlt} fill sizes="(max-width: 960px) 92vw, 520px" />
          </figure>
          <div className="why__copy">
            <p className="eyebrow">{w.eyebrow}</p>
            <Title id="why-h" value={w.title} />
            <p className="lead">{w.body}</p>
            <ol className="why__list">
              {w.points.map((p) => (
                <li key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="refs">
          <p className="refs__label">{w.refLabel}</p>
          <ul className="refs__wall">
            {w.refs.map((name, i) => {
              const logo = REFERENCE_LOGOS[i];
              return logo ? (
                <li key={name} className={`ref${logo.tone === "dark" ? " ref--dark" : ""}${logo.wide ? " ref--wide" : ""}`}>
                  <Image src={logo.src} alt={name} sizes="120px" />
                </li>
              ) : null;
            })}
          </ul>
          <p className="refs__note">{w.refNote}</p>
        </div>
      </div>
    </section>
  );
}
