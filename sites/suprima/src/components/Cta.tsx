import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { Bubbles, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { Title } from "./Title";

/** Contact + call to action. No form: phone and e-mail links only. */
export function Cta({ t }: { t: Content }) {
  const c = t.cta;
  const d = t.contact;
  return (
    <section className="section section--blue" id={ANCHORS.contact} data-section="contact" aria-labelledby="cta-h">
      <Bubbles className="cta__bubbles" />
      <div className="wrap cta">
        <div className="cta__copy">
          <p className="eyebrow">{c.eyebrow}</p>
          <Title id="cta-h" value={c.title} />
          <p className="lead">{c.body}</p>
        </div>
        <ul className="cta__list">
          <li>
            <PhoneIcon />
            <span className="cta__label">{c.phoneLabel}</span>
            <a className="btn btn--sun" href={`tel:${d.phoneTel}`} data-track>{d.phoneDisplay}</a>
          </li>
          <li>
            <MailIcon />
            <span className="cta__label">{c.emailLabel}</span>
            <a className="cta__link" href={`mailto:${d.email}`}>{d.email}</a>
          </li>
          <li>
            <PinIcon />
            <span className="cta__label">{c.addressLabel}</span>
            <span className="cta__text">{d.street}, {d.city}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
