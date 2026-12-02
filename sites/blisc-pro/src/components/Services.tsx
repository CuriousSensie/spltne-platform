import { Eyebrow } from "@/components/Eyebrow";
import { Photo } from "@/components/Photo";
import { ServiceArt } from "@/components/art/ServiceArt";
import { ServiceIndex } from "@/components/ServiceIndex";
import { Title } from "@/components/Title";
import { ANCHORS, SERVICES } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Services({ t }: { t: Content["services"] }) {
  const panels = t.items.map((item, i) => {
    const meta = SERVICES[i];
    if (!meta) return null;
    // Real photo wins over the vector art once the client supplies one. The panel itself is decorative, so the photo carries no alt text.
    return meta.photo ? <Photo key={meta.key} src={meta.photo} alt="" sizes="(min-width: 1024px) 40vw, 0px" /> : <ServiceArt key={meta.key} k={meta.key} />;
  });
  return (
    <section id={ANCHORS.services} className="section section--paper" data-surface="paper" aria-labelledby="services-title">
      <div className="container">
        <div className="svc-head">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="services-title" className="h2" data-reveal>
            <Title t={t.title} />
          </h2>
          <p className="lead" data-reveal>
            {t.intro}
          </p>
        </div>
        <ServiceIndex items={t.items} panels={panels} />
      </div>
    </section>
  );
}
