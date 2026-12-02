import { Button } from "@/components/Button";
import { ArrowIcon } from "@/components/icons";
import { DimLine } from "@/components/DimLine";
import { mailto } from "@/lib/mail";
import type { Content } from "@/lib/types";

export function Jobs({ t }: { t: Content }) {
  const { zaposlitev, contact } = t;
  return (
    <section id="zaposlitev" className="s s--paper jobs" aria-labelledby="jobs-title">
      <div className="container">
        <DimLine label={zaposlitev.eyebrow} />
        <div className="jobs__grid">
          <div className="jobs__intro">
            <h2 id="jobs-title" className="h2">
              {zaposlitev.title}
            </h2>
            <p className="lead">{zaposlitev.text}</p>
          </div>
          <div className="jobs__side">
            <ul className="jobs__roles" role="list">
              {zaposlitev.roles.map((role) => (
                <li key={role.name} className="rv">
                  <a className="jobs__role" href={mailto(contact.email, `${zaposlitev.mailSubject}: ${role.name}`)}>
                    <span className="jobs__role-name">{role.name}</span>
                    <span className="jobs__role-text">{role.text}</span>
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
            <div className="jobs__actions">
              <Button href={`tel:${zaposlitev.phoneTel}`} variant="primary">
                {zaposlitev.callLabel} {zaposlitev.phoneDisplay}
              </Button>
              <Button href={mailto(contact.email, zaposlitev.mailSubject)} variant="line" icon="arrow">
                {zaposlitev.writeLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
