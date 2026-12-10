import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { LockIcon } from "./Icons";
import { Title } from "./Title";

/** Why Kristina: the privacy pledge drawn as a door hanger, and three "instead of" rows. */
export function Why({ t }: { t: Content }) {
  const w = t.why;
  return (
    <section className="section" id={ANCHORS.why} data-section="why" aria-labelledby="why-h">
      <div className="wrap why">
        <div className="why__left">
          <p className="eyebrow">{w.eyebrow}</p>
          <Title id="why-h" value={w.title} />
          <p className="lead">{w.lead}</p>
          <div className="hanger">
            <span className="hanger__hole" aria-hidden="true" />
            <p className="hanger__top"><LockIcon />{w.pledgeTop}</p>
            <h3 className="hanger__pledge">{w.pledge}</h3>
            <p className="hanger__note">{w.pledgeNote}</p>
          </div>
        </div>
        <ul className="rows">
          {w.rows.map((r) => (
            <li key={r.alt}>
              <p className="rows__instead">{w.insteadLabel} <strong>{r.alt}</strong></p>
              <p className="rows__body">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
