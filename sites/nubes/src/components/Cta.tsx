import type { Content } from "@/lib/types";
import { Confetti } from "./Confetti";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { Title } from "./Title";

/** Contact: tel and mailto links only, no form. */
export function Cta({ t }: { t: Content }) {
  const c = t.cta;
  const d = t.contact;
  return (
    <section className="section section--sky" data-section="contact" aria-labelledby="cta-h">
      <Confetti set="band" />
      <div className="wrap cta">
        <div className="cta__copy">
          <p className="eyebrow">{c.eyebrow}</p>
          <Title id="cta-h" value={c.title} />
          <p className="lead">{c.body}</p>
        </div>
        <ul className="cta__cards">
          <li>
            <p className="cta__label">{c.phoneLabel}</p>
            <a className="btn btn--ink btn--lg" href={`tel:${d.phoneTel}`} data-track>
              <PhoneIcon width={22} height={22} />
              <span>{d.phoneDisplay}</span>
            </a>
          </li>
          <li>
            <p className="cta__label">{c.emailLabel}</p>
            <a className="btn btn--white btn--lg" href={`mailto:${d.email}`}>
              <MailIcon width={22} height={22} />
              <span>{d.email}</span>
            </a>
          </li>
          <li>
            <p className="cta__label">{c.addressLabel}</p>
            <p className="cta__addr"><PinIcon width={20} height={20} /><span>{d.street}, {d.city}</span></p>
          </li>
        </ul>
      </div>
    </section>
  );
}
