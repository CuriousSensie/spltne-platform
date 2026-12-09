import type { Content } from "@/lib/types";
import { ArcMark, MailIcon, PhoneIcon } from "./Icons";
import { Title } from "./Title";

/** Contact, hours, where we work and the (default) three steps. Links only, no form. */
export function Contact({ t }: { t: Content }) {
  const c = t.contactSection;
  const d = t.contact;
  return (
    <section className="contact" data-section="kontakt" aria-labelledby="kontakt-h">
      <div className="wrap">
        <div className="contact__grid">
          <div className="contact__main">
            <p className="eyebrow">
              <ArcMark />
              {c.eyebrow}
            </p>
            <Title id="kontakt-h" value={c.title} />
            <p className="lead">{c.body}</p>
            <div className="hero__cta">
              <a className="btn btn--leaf" href={`tel:${d.phoneTel}`} data-track>
                <PhoneIcon />
                <span>{d.phoneDisplay}</span>
              </a>
              <a className="btn btn--line-light" href={`mailto:${d.email}`}>
                <MailIcon />
                <span>{d.email}</span>
              </a>
            </div>
          </div>
          <dl className="facts">
            <div>
              <dt>{c.addressLabel}</dt>
              <dd>
                {d.street}, {d.city}
              </dd>
            </div>
            <div>
              <dt>{c.hoursLabel}</dt>
              <dd>{c.hoursValue}</dd>
            </div>
            <div>
              <dt>{c.areaLabel}</dt>
              <dd>
                {c.areaValue} <span className="facts__sub">{c.areaBody}</span>
              </dd>
            </div>
          </dl>
        </div>
        <div className="steps">
          <p className="label">{c.stepsLabel}</p>
          <ol>
            {c.steps.map((s, i) => (
              <li key={s.name}>
                <span className="steps__no" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
