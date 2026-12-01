import { FacadeList } from "@/components/FacadeList";
import { RefCurrent } from "@/components/RefCurrent";
import { RefTimeline } from "@/components/RefTimeline";
import { SectionHead } from "@/components/SectionHead";
import type { Content } from "@/lib/types";

export function References({ reference }: { reference: Content["reference"] }) {
  return (
    <section id="reference" className="s s--paper reference" aria-labelledby="reference-title">
      <div className="container">
        <SectionHead id="reference-title" eyebrow={reference.eyebrow} title={reference.title} lead={reference.lead} />
        <RefCurrent current={reference.current} />
        <RefTimeline timeline={reference.timeline} />
        <FacadeList facade={reference.facade} />
      </div>
    </section>
  );
}
