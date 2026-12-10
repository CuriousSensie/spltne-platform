import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Title } from "./Title";
import { Week } from "./Week";

/** Signature section "Vaš teden s Kristino": dark band with the interactive planner. */
export function WeekSection({ t }: { t: Content }) {
  const w = t.week;
  return (
    <section className="section section--ink wiped" id={ANCHORS.week} data-section="week" aria-labelledby="week-h">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow">{w.eyebrow}</p>
            <Title id="week-h" value={w.title} />
          </div>
          <p className="lead">{w.intro}</p>
        </div>
        <Week w={w} phoneTel={t.contact.phoneTel} phoneDisplay={t.contact.phoneDisplay} />
      </div>
    </section>
  );
}
