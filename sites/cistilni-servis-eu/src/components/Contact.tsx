import type { Content } from "@/lib/types";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { Title } from "./Title";

/** Contact (tel / mailto only, no form), the default three steps, and the registry facts that say who we are. */
export function Contact({ t }: { t: Content }) {
  const c = t.cta;
  const d = t.contact;
  return (
    <section className="sec sec--pine" id="kontakt" data-section="contact" aria-labelledby="ct-h">
      <div className="wrap ct">
        <div className="ct__copy">
          <p className="eyebrow eyebrow--lime">{c.eyebrow}</p>
          <Title id="ct-h" value={c.title} />
          <p className="lead">{c.body}</p>
          <div className="ct__steps">
            <h3 className="ct__stitle">{t.process.title.before}{t.process.title.em ? <em>{t.process.title.em}</em> : null}{t.process.title.after}</h3>
            <ol>
              {t.process.steps.map((s) => (
                <li key={s.name}>
                  <strong>{s.name}</strong>
                  <span>{s.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="ct__card">
          <p className="ct__lab">{c.phoneLabel}</p>
          <h3 className="ct__phone">
            <a href={`tel:${d.phoneTel}`} data-track>
              <PhoneIcon />
              {d.phoneDisplay}
            </a>
          </h3>
          <p className="ct__lab">{c.emailLabel}</p>
          <p className="ct__mail">
            <a href={`mailto:${d.email}`}>
              <MailIcon />
              {d.email}
            </a>
          </p>
          <p className="ct__lab">{c.addressLabel}</p>
          <p className="ct__addr">
            <PinIcon />
            <span>
              {d.street}, {d.city}
            </span>
          </p>
          <div className="ct__about">
            <p className="ct__lab">{t.area.eyebrow}</p>
            <p>{t.area.body}</p>
            <dl>
              {t.area.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
