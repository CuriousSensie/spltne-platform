import { ContactCard } from "@/components/ContactCard";
import { Title } from "@/components/Title";
import { WorkOrderBuilder } from "@/components/WorkOrderBuilder";
import { plainMailto } from "@/lib/mailto";
import { rv } from "@/lib/reveal";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** The conversion section: the work-order builder (client) with the heading and the contact card passed in. */
export function Inquiry({ t, contact }: { t: Content["inquiry"]; contact: Content["contact"] }) {
  return (
    <section id={ANCHORS.inquiry} className="inq section" aria-labelledby="inq-title">
      <div className="wrap">
        <WorkOrderBuilder
          t={t}
          email={contact.email}
          phoneDisplay={contact.phoneDisplay}
          phoneTel={contact.phoneTel}
          fallbackHref={plainMailto(contact.email, t.mail.subject)}
          head={
            <header className="inq__head" {...rv()}>
              <p className="eyebrow">{t.eyebrow}</p>
              <h2 id="inq-title" className="h2">
                <Title value={t.title} />
              </h2>
              <p className="lead">{t.intro}</p>
            </header>
          }
          aside={<ContactCard contact={contact} />}
        />
      </div>
    </section>
  );
}
