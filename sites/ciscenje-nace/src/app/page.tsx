import Image from "next/image";
import logo from "@/assets/nace-logo.jpg";
import { ServicesSection, StoneSection, WorkSection } from "@/components/Details";
import { StoneLoupe } from "@/components/StoneLoupe";
import { getContent } from "@/lib/content";

export default async function Page() {
  const t = await getContent();
  const { brand, contact, hero } = t;
  const phoneHref = contact.phoneTel && contact.phoneDisplay ? `tel:${contact.phoneTel}` : "";
  const emailHref = contact.email ? `mailto:${contact.email}` : "";

  return (
    <>
      <a className="skip-link" href="#vsebina">{brand.skip}</a>
      <header className="header">
        <div className="wrap header__row">
          <a className="header__brand" href="/" aria-label={brand.name}>
            <Image src={logo} alt={brand.logoAlt} unoptimized />
          </a>
          {phoneHref && (
            <a className="header__call" href={phoneHref} aria-label={`${brand.callLabel} ${contact.phoneDisplay}`}>
              <span className="call-mark" aria-hidden="true">↗</span>
              {contact.phoneDisplay}
            </a>
          )}
        </div>
      </header>
      <main id="vsebina">
        <section className="hero" data-section="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <div className="hero__intro">
              <div>
                <p className="hero__place">{hero.location}</p>
                <h1 id="hero-title">
                  {hero.title}
                  {hero.secondLine && <span>{hero.secondLine}</span>}
                </h1>
              </div>
              <div className="hero__summary">
                <p>{hero.description}</p>
                {phoneHref && (
                  <a className="call-button" href={phoneHref} data-track>
                    {brand.callLabel} {contact.phoneDisplay}
                    <span className="call-mark" aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
            <StoneLoupe hero={hero} credit={t.work.credit} />
          </div>
        </section>
        <ServicesSection copy={t.services} phoneHref={phoneHref} />
        <StoneSection copy={t.stone} />
        <WorkSection copy={t.work} />
        <section className="contact" data-section="contact" aria-labelledby="contact-title">
          <div className="wrap contact__layout">
            <div className="contact__intro">
              <h2 id="contact-title">{contact.title}</h2>
              <p>{contact.description}</p>
            </div>
            <address className="contact__paper">
              <dl>
                {phoneHref && (
                  <div className="contact__method">
                    <dt>{contact.phoneLabel}</dt>
                    <dd><a href={phoneHref} data-track><span>{contact.phoneDisplay}</span><span aria-hidden="true">↗</span></a></dd>
                  </div>
                )}
                {emailHref && (
                  <div className="contact__method">
                    <dt>{contact.emailLabel}</dt>
                    <dd><a href={emailHref}><span>{contact.email}</span><span aria-hidden="true">↗</span></a></dd>
                  </div>
                )}
                {contact.address && (
                  <div className="contact__address">
                    <dt>{contact.addressLabel}</dt>
                    <dd>{contact.address}</dd>
                  </div>
                )}
              </dl>
              {!phoneHref && !emailHref && <p>{contact.fallback}</p>}
            </address>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer__row">
          <span aria-hidden="true" className="footer__ring" />
          <p>© {t.footer.line}</p>
        </div>
      </footer>
    </>
  );
}
