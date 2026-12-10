import type { Content } from "@/lib/types";
import { ANCHORS, mailtoHref } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { Title } from "./Title";

/** Contact + call to action. No form: phone and e-mail links only. */
export function Contact({ t }: { t: Content }) {
  const c = t.cta;
  const d = t.contact;
  return (
    <section className="section section--cyan" id={ANCHORS.contact} data-section="contact" aria-labelledby="contact-h">
      <div className="wrap contact">
        <div className="contact__copy">
          <p className="eyebrow">{c.eyebrow}</p>
          <Title id="contact-h" value={c.title} />
          <p className="lead">{c.body}</p>
        </div>
        <ul className="contact__list">
          <li>
            <PhoneIcon />
            <span className="contact__label">{c.phoneLabel}</span>
            <a className="btn btn--ink" href={`tel:${d.phoneTel}`} data-track>{d.phoneDisplay}</a>
          </li>
          <li>
            <MailIcon />
            <span className="contact__label">{c.emailLabel}</span>
            <a className="contact__link" href={mailtoHref(d.email, t.mail.subject, t.mail.body)}>{d.email}</a>
          </li>
          <li>
            <PinIcon />
            <span className="contact__label">{c.addressLabel}</span>
            <span className="contact__text">{d.street}, {d.city}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
