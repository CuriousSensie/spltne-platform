import { Eyebrow } from "@/components/Eyebrow";
import { InquiryBuilder } from "@/components/InquiryBuilder";
import { Title } from "@/components/Title";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Inquiry({ t, email }: { t: Content["inquiry"]; email: string }) {
  return (
    <section id={ANCHORS.inquiry} className="section section--mist" data-surface="mist" aria-labelledby="inquiry-title">
      <div className="container inquiry">
        <div className="inquiry__head">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="inquiry-title" className="h2" data-reveal>
            <Title t={t.title} />
          </h2>
          <p className="lead" data-reveal>
            {t.intro}
          </p>
        </div>
        <div className="inquiry__card" data-reveal>
          <InquiryBuilder t={t} email={email} />
        </div>
      </div>
    </section>
  );
}
