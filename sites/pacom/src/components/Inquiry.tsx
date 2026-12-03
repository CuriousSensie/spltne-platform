import { ContactCard } from "@/components/ContactCard";
import { Title } from "@/components/Title";
import { rv } from "@/lib/reveal";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** The conversion section: heading and the contact card (phone, email). No form. */
export function Inquiry({ t, contact }: { t: Content["inquiry"]; contact: Content["contact"] }) {
  return (
    <section id={ANCHORS.inquiry} className="inq section" aria-labelledby="inq-title">
      <div className="wrap">
        <div className="inq__grid">
          <header className="inq__head" {...rv()}>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="inq-title" className="h2">
              <Title value={t.title} />
            </h2>
            <p className="lead">{t.intro}</p>
          </header>
          <div className="inq__side">
            <ContactCard contact={contact} />
          </div>
        </div>
      </div>
    </section>
  );
}
