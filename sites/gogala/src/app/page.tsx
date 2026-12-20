import Image from "next/image";
import logo from "@/assets/gogala-logo.webp";
import cutaway from "@/assets/kanalizacijski-prerez.webp";
import { Explorer } from "@/components/Explorer";
import { PhoneLink } from "@/components/Links";
import { Contact, ExtraServices, FieldProof, History } from "@/components/Supporting";
import { getContent } from "@/lib/content";

export default async function Page() {
  const { brand, hero, methods, proof, other, history, contact } = await getContent();
  const hasMethods = [methods.drain, methods.line, methods.camera].some(({ tab, title }) => tab.trim() && title.trim());

  return (
    <div className="gogala">
      <a className="skip-link" href="#vsebina">{brand.skip}</a>
      <header className="site-header">
        <div className="wrap site-header__inner">
          <a href="/" className="site-header__brand" aria-label={brand.name}>
            <Image src={logo} alt={brand.logoAlt} width={98} height={81} sizes="100px" />
          </a>
          {contact.phone ? (
            <PhoneLink className="button button--header" phone={contact.phoneTel}>
              <span><span className="site-header__call">{brand.call} </span>{contact.phone}</span>
            </PhoneLink>
          ) : null}
        </div>
      </header>
      <main id="vsebina">
        <section className="hero" data-section="hero" aria-labelledby="hero-title">
          <div className="wrap hero__inner">
            <div className="hero__copy">
              {hero.place ? <p className="hero__place">{hero.place}</p> : null}
              <h1 id="hero-title">{hero.title}</h1>
              <p className="hero__lead">{hero.body}</p>
              <div className="hero__links">
                {contact.phone ? (
                  <PhoneLink className="button button--orange" phone={contact.phoneTel}>
                    <span>{brand.call} {contact.phone}</span>
                  </PhoneLink>
                ) : null}
                {hasMethods && hero.methodLink ? (
                  <a className="method-link" href="#storitve" data-track>
                    {hero.methodLink}
                    <span aria-hidden="true">↓</span>
                  </a>
                ) : null}
              </div>
            </div>
            <figure className="hero__figure">
              <Image src={cutaway} alt={hero.photo.alt} preload sizes="(max-width: 800px) 100vw, (max-width: 1680px) 62vw, 1050px" />
              {hero.photo.caption ? <figcaption>{hero.photo.caption}</figcaption> : null}
            </figure>
          </div>
        </section>
        <Explorer methods={methods} />
        <FieldProof proof={proof} />
        <ExtraServices other={other} phone={contact.phoneTel} />
        <History history={history} address={contact.address} />
        <Contact contact={contact} />
      </main>
      <footer className="site-footer">
        <div className="wrap site-footer__inner">
          <p>© {brand.name}</p>
          <p>{contact.address}</p>
        </div>
      </footer>
    </div>
  );
}
