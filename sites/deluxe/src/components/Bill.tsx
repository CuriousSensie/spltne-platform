import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Receipt } from "./Receipt";
import { Sparkle } from "./Icons";
import { Title } from "./Title";

/** Signature section "Vaš račun": the receipt component on a dark plum band with a gabled top edge. */
export function Bill({ t }: { t: Content }) {
  const b = t.bill;
  return (
    <section className="section section--plum roofed" id={ANCHORS.bill} data-section="bill" aria-labelledby="bill-h">
      <Sparkle className="plum__spark plum__spark--a" />
      <Sparkle className="plum__spark plum__spark--b" />
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">{b.eyebrow}</p>
            <Title id="bill-h" value={b.title} />
          </div>
          <p className="lead">{b.intro}</p>
        </div>
        <Receipt r={b} phoneTel={t.contact.phoneTel} phoneDisplay={t.contact.phoneDisplay} />
      </div>
    </section>
  );
}
