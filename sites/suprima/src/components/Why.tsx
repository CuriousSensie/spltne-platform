import Image from "next/image";
import team from "@/assets/ekipa.jpg";
import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";

/** Why Suprima: four pillars from the company's own values, with its one real photo. */
export function Why({ t }: { t: Content }) {
  const w = t.why;
  return (
    <section className="section" id={ANCHORS.why} data-section="why" aria-labelledby="why-h">
      <div className="wrap why">
        <div className="why__copy">
          <p className="eyebrow">{w.eyebrow}</p>
          <Title id="why-h" value={w.title} />
          <p className="lead">{w.body}</p>
          <ol className="pillars">
            {w.items.map((item, i) => (
              <li key={item.name}>
                <span className="pillars__n" aria-hidden="true">{i + 1}</span>
                <h3>{item.name}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure className="why__photo">
          <Image src={team} alt={w.photoAlt} sizes="(max-width: 900px) 70vw, 380px" />
        </figure>
      </div>
    </section>
  );
}
