import Image from "next/image";
import logo from "@/assets/logo.png";
import { Contact } from "@/components/Contact";
import { Evidence } from "@/components/Evidence";
import { ExteriorStudy } from "@/components/ExteriorStudy";
import { BusinessCleaning, InteriorServices } from "@/components/Services";
import { getContent } from "@/lib/content";

export default async function Page() {
  const { brand, hero, contact, business, interior, references } = await getContent();
  const phone = contact.phoneTel.trim() && contact.phoneDisplay.trim()
    ? `tel:${contact.phoneTel.trim()}`
    : undefined;
  const email = contact.email.trim();

  return (
    <div className="site">
      <a className="skip-link" href="#main">{brand.skip}</a>
      <header className="masthead">
        <div className="wrap masthead-inner">
          <a className="brand-link" href="/">
            <Image src={logo} alt={brand.name} width={228} sizes="(max-width: 560px) 148px, 228px" />
          </a>
          {phone && (
            <a className="masthead-call" href={phone} aria-label={`${brand.callLabel} ${contact.phoneDisplay}`} data-track>
              <span className="masthead-call-label">{brand.callLabel}{" "}</span>
              <b>{contact.phoneDisplay}</b><span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <ExteriorStudy hero={hero}>
          <div className="hero-copy">
            <p className="hero-local">{hero.location}</p>
            <h1 id="heading-main">
              {hero.title.before}
              {hero.title.em ? <em>{hero.title.em}</em> : null}
              {hero.title.after}
            </h1>
            <p className="hero-summary">{hero.intro}</p>
            {phone && (
              <a className="main-call" href={phone} data-track>
                {hero.call}<span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </ExteriorStudy>
        <BusinessCleaning business={business} erpo={references.erpo} />
        <InteriorServices interior={interior} medvode={references.medvode} />
        <Evidence references={references} />
        <Contact details={contact} phone={phone} email={email} />
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p>© {brand.legalName}</p>
          {(phone || email) && (
            <div>
              {phone && <a href={phone}>{contact.phoneDisplay}</a>}
              {email && <a href={`mailto:${email}`}>{email}</a>}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
