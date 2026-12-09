import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { PlanSheet } from "./PlanSheet";
import { Title } from "./Title";

/** Signature section: the cleaning plan as a checklist that ticks itself. */
export function Plan({ t }: { t: Content }) {
  const p = t.plan;
  return (
    <section className="section section--ink" id={ANCHORS.plan} data-section="plan" aria-labelledby="plan-h">
      <div className="wrap">
        <div className="plan__intro">
          <p className="eyebrow">{p.eyebrow}</p>
          <Title id="plan-h" value={p.title} />
          <p className="lead">{p.intro}</p>
        </div>
        <PlanSheet sheetLabel={p.sheetLabel} progressOf={p.progressOf} progressDone={p.progressDone} groups={p.groups} />
      </div>
    </section>
  );
}
