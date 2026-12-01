import Image from "next/image";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { Glint } from "@/components/Glint";
import { RoofOrnament } from "@/components/RoofOrnament";
import { Title } from "@/components/Title";
import logo from "@/assets/logo.png";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

export function ContactBand({ t, contact, nav, logoAlt }: { t: Content["contactBand"]; contact: Content["contact"]; nav: Content["nav"]; logoAlt: string }) {
  return (
    <section id={ANCHORS.contact} className="contact" data-surface="navy-950" aria-labelledby="contact-title">
      <RoofOrnament className="contact__roof" />
      <div className="container contact__in">
        <div className="contact__left">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="contact-title" className="h2 h2--xl" data-reveal>
            <Title t={t.title} />
          </h2>
          <p className="lead" data-reveal>
            {t.body}
          </p>
          <div className="contact__cta" data-reveal>
            <Button href={`tel:${contact.phoneTel}`} variant="solid" large>
              {contact.callButton} {contact.phoneDisplay}
            </Button>
          </div>
        </div>
        <div className="contact__right">
          <dl className="contact__list">
            <div data-reveal>
              <dt>{contact.labelPhone}</dt>
              <dd>
                <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
              </dd>
            </div>
            <div data-reveal>
              <dt>{contact.labelEmail}</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div data-reveal>
              <dt>{contact.labelAddress}</dt>
              <dd>
                {contact.street}, {contact.city}
              </dd>
            </div>
            <div data-reveal>
              <dt>{contact.labelSocial}</dt>
              <dd>
                <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer">
                  {contact.facebookLabel} <span aria-hidden="true">→</span>
                  <span className="sr-only"> {nav.newTab}</span>
                </a>
              </dd>
            </div>
          </dl>
          <div className="seal" data-reveal>
            <Image src={logo} alt={logoAlt} width={150} sizes="150px" className="seal__img" />
            <p className="seal__name">{contact.company}</p>
            <Glint size={14} className="seal__glint" />
          </div>
        </div>
      </div>
    </section>
  );
}
