import { Btn } from "@/components/Btn";
import { Photo } from "@/components/Photo";
import { Title } from "@/components/Title";
import { rv } from "@/lib/reveal";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** The one dark band. The photo sits at opacity .22 over flat iris (opacity only, no overlay or blend). */
export function CtaBand({ cta, phoneTel }: { cta: Content["cta"]; phoneTel: string }) {
  return (
    <section className="band on-dark" aria-labelledby="cta-title">
      <Photo k="band" alt="" decorative sizes="100vw" className="band__photo" />
      <div className="wrap band__in" {...rv()}>
        <h2 id="cta-title" className="h2 band__title">
          <Title value={cta.title} />
        </h2>
        <p className="lead band__body">{cta.body}</p>
        <div className="band__cta">
          <Btn href={`#${ANCHORS.inquiry}`} variant="onDark">
            {cta.primary}
          </Btn>
          <Btn href={`tel:${phoneTel}`} variant="onDarkOutline" icon="phone">
            {cta.secondary}
          </Btn>
        </div>
      </div>
    </section>
  );
}
