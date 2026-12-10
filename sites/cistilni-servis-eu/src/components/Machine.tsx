import Image from "next/image";
import after from "@/assets/photo/sofa-after.jpg";
import before from "@/assets/photo/sofa-before.jpg";
import karcher from "@/assets/photo/karcher.jpg";
import type { Content } from "@/lib/types";
import { Title } from "./Title";

/**
 * Second business line: Karcher rental for people who prefer to do it themselves, and the deep cleaning we do for
 * those who do not. The before/after photos are the company's own, shown whole (their own "Prej" / "Potem" labels).
 */
export function Machine({ t }: { t: Content }) {
  const m = t.machine;
  return (
    <section className="sec sec--lime" id="stroji" data-section="machine" aria-labelledby="mc-h">
      <div className="wrap mc">
        <div className="mc__copy">
          <p className="eyebrow eyebrow--pine">{m.eyebrow}</p>
          <Title id="mc-h" value={m.title} />
          <p className="lead">{m.body}</p>
          <div className="mc__prices">
            <p className="mc__plabel">{m.priceLabel}</p>
            <ul>
              {m.prices.map((p) => (
                <li key={p.name}>
                  <span>{p.name}</span>
                  <h3>{p.value}</h3>
                </li>
              ))}
            </ul>
            <p className="mc__note">{m.priceNote}</p>
          </div>
        </div>
        <div className="mc__ba">
          <figure>
            <div className="mc__pair">
              <div className="mc__shot">
                <Image src={before} alt={m.beforeAlt} fill sizes="(max-width: 900px) 46vw, 320px" />
              </div>
              <div className="mc__shot">
                <Image src={after} alt={m.afterAlt} fill sizes="(max-width: 900px) 46vw, 320px" />
              </div>
            </div>
            <figcaption>{m.caption}</figcaption>
          </figure>
          <div className="mc__deep">
            <figure className="mc__machine">
              <Image src={karcher} alt={m.machineAlt} sizes="160px" />
            </figure>
            <div>
              <h3>{m.deepTitle}</h3>
              <p>{m.deepBody}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
