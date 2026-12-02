import { Eyebrow } from "@/components/Eyebrow";
import { RoofLine } from "@/components/RoofLine";
import { Title } from "@/components/Title";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Process({ t }: { t: Content["process"] }) {
  return (
    <section id={ANCHORS.process} className="section section--paper" data-surface="paper" aria-labelledby="process-title">
      <div className="container">
        <div className="head head--wide">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="process-title" className="h2" data-reveal>
            <Title t={t.title} />
          </h2>
        </div>
        <RoofLine steps={t.steps} ariaLabel={t.ariaLabel} />
      </div>
    </section>
  );
}
