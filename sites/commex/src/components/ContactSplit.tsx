import { ExternalIcon } from "@/components/icons";
import { DimLine } from "@/components/DimLine";
import { MailtoForm } from "@/components/MailtoForm";
import type { Content } from "@/lib/types";

/** Conversion block: hi-vis yellow contact details on the left, the mock mailto form on white on the right. */
export function ContactSplit({ t }: { t: Content }) {
  const { kontakt, contact, contactForm } = t;
  return (
    <section id="kontakt" className="kontakt" aria-labelledby="kontakt-title">
      <div className="kontakt__left">
        <div className="kontakt__in">
          <DimLine label={kontakt.eyebrow} />
          <h2 id="kontakt-title" className="h2 kontakt__title">
            {kontakt.title}
          </h2>
          <p className="lead kontakt__lead">{kontakt.lead}</p>
          <dl className="kontakt__list">
            <div className="kontakt__phones">
              <dt className="visually-hidden">{contact.phoneLabel}</dt>
              <dd>
                <a className="kontakt__phone" href={`tel:${contact.phoneTel}`}>
                  {contact.phoneDisplay}
                </a>
              </dd>
              <dt className="visually-hidden">{contact.mobileLabel}</dt>
              <dd>
                <a className="kontakt__phone" href={`tel:${contact.mobileTel}`}>
                  {contact.mobileDisplay}
                </a>
              </dd>
            </div>
            <div className="kontakt__row">
              <dt>{contact.emailLabel}</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div className="kontakt__row">
              <dt>{contact.addressLabel}</dt>
              <dd>
                <address>
                  {contact.street}, {contact.city}
                </address>
                <a className="kontakt__map" href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                  {contact.mapLabel}
                  <ExternalIcon />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="kontakt__right">
        <div className="kontakt__in">
          <MailtoForm form={contactForm} email={contact.email} />
        </div>
      </div>
    </section>
  );
}
