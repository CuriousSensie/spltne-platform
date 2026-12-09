import Image from "next/image";
import vrtec from "@/assets/vrtec-stroj.jpg";
import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";

/** Where we work + about us: seat, registry date, the story (company claim), a real photo of a job. */
export function Area({ t }: { t: Content }) {
  const a = t.area;
  return (
    <section className="section section--foam" id={ANCHORS.area} data-section="area" aria-labelledby="area-h">
      <div className="wrap area">
        <div className="area__copy">
          <p className="eyebrow">{a.eyebrow}</p>
          <Title id="area-h" value={a.title} />
          <p className="lead">{a.body}</p>
          <dl className="facts">
            {a.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="area__photo">
          <Image src={vrtec} alt={a.photoAlt} sizes="(max-width: 900px) 92vw, 560px" />
        </figure>
      </div>
    </section>
  );
}
