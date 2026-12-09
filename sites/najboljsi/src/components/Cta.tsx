import type { Content } from "@/lib/types";
import { ANCHORS } from "@/lib/site";
import { PhoneIcon, PinIcon, Sparkle } from "./Icons";
import { Title } from "./Title";

/** Contact + call to action. No form: phone link (and e-mail only when one is confirmed). */
export function Cta({ t }: { t: Content }) {
  const c = t.cta;
  const d = t.contact;
  return (
    <section className="section section--teal cta-sec" id={ANCHORS.contact} data-section="contact" aria-labelledby="cta-h">
      <div className="wrap cta">
        <div className="cta__copy">
          <p className="eyebrow">{c.eyebrow}</p>
          <Title id="cta-h" value={c.title} />
          <p className="lead">{c.body}</p>
          <p className="cta__tell">{c.tellLabel}</p>
          <ul className="tell">
            {c.tell.map((x) => (
              <li key={x}>
                <Sparkle className="spark" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <ul className="cta__list">
          <li>
            <PhoneIcon />
            <span className="cta__label">{c.phoneLabel}</span>
            <a className="btn btn--orange" href={`tel:${d.phoneTel}`} data-track>{d.phoneDisplay}</a>
          </li>
          {d.email ? (
            <li>
              <span className="cta__label">{c.emailLabel}</span>
              <a className="cta__link" href={`mailto:${d.email}`}>{d.email}</a>
            </li>
          ) : null}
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
