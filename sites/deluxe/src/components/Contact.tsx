import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { MailIcon, PhoneIcon, PinIcon, Roof, Sparkle, TruckIcon } from "./Icons";
import { Title } from "./Title";

/** Contact + where we are. No form: phone and e-mail links only. */
export function Contact({ t }: { t: Content }) {
  const c = t.contactSection;
  const d = t.contact;
  return (
    <section className="section section--ink roofed" id={ANCHORS.contact} data-section="contact" aria-labelledby="contact-h">
      <Sparkle className="plum__spark plum__spark--a" />
      <div className="wrap contact">
        <div className="contact__copy">
          <Roof className="contact__roof" />
          <p className="eyebrow">{c.eyebrow}</p>
          <Title id="contact-h" value={c.title} />
          <p className="lead">{c.body}</p>
          <dl className="contact__facts">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="contact__list">
          <li>
            <PhoneIcon />
            <span className="contact__label">{c.phoneLabel}</span>
            <a className="btn btn--gold" href={`tel:${d.phoneTel}`} data-track>{d.phoneDisplay}</a>
          </li>
          <li>
            <MailIcon />
            <span className="contact__label">{c.emailLabel}</span>
            <a className="contact__link" href={`mailto:${d.email}`}>{d.email}</a>
          </li>
          <li>
            <PinIcon />
            <span className="contact__label">{c.addressLabel}</span>
            <span className="contact__text">{d.street}, {d.city}</span>
          </li>
          <li>
            <TruckIcon />
            <span className="contact__label">{c.pickupLabel}</span>
            <span className="contact__text">{c.pickupText}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
