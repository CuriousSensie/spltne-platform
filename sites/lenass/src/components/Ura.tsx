import type { Content } from "@/lib/types";
import { ArcMark } from "./Icons";
import { Dial } from "./Dial";
import { Title } from "./Title";

/** Signature section: the 24-hour cleaning ring (dark, "night" band of the page). */
export function Ura({ t }: { t: Content }) {
  const d = t.dial;
  return (
    <section className="ura" data-section="ura" aria-labelledby="ura-h">
      <div className="wrap">
        <header className="sechead sechead--light">
          <p className="eyebrow">
            <ArcMark />
            {d.eyebrow}
          </p>
          <Title id="ura-h" value={d.title} />
          <p className="lead">{d.intro}</p>
        </header>
        <Dial
          eyebrow={d.eyebrow}
          dialLabel={d.dialLabel}
          contactArc={d.contactArc}
          needLabel={d.needLabel}
          doesLabel={d.doesLabel}
          partsLabel={d.partsLabel}
          parts={d.parts}
          contactName={d.contactName}
          contactBody={d.contactBody}
          scaleNote={d.scaleNote}
          phoneTel={t.contact.phoneTel}
          phoneDisplay={t.contact.phoneDisplay}
        />
      </div>
    </section>
  );
}
