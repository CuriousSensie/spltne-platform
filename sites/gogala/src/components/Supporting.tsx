import Image from "next/image";
import van from "@/assets/kombi-arhiv.webp";
import tanker from "@/assets/cisterna-arhiv.jpg";
import type { Content } from "@/content";
import { hasSourceLink, PhoneLink, SourceLink } from "./Links";

function ArchiveCaption({ caption }: { caption: string }) {
  const separator = caption.indexOf(" · ");
  if (separator === -1) return <figcaption>{caption}</figcaption>;
  return <figcaption>{caption.slice(0, separator)}<span>{caption.slice(separator)}</span></figcaption>;
}

export function FieldProof({ proof }: { proof: Content["proof"] }) {
  return (
    <section className="field" data-section="proof" aria-labelledby="field-title">
      <div className="wrap">
        <h2 id="field-title">{proof.title}</h2>
        <div className="field__layout">
          <div className="archive">
            <figure className="archive__frame archive__frame--van">
              <Image src={van} alt={proof.van.alt} sizes="(max-width: 620px) 44vw, 220px" />
              <ArchiveCaption caption={proof.van.caption} />
            </figure>
            <figure className="archive__frame archive__frame--tanker">
              <Image src={tanker} alt={proof.tanker.alt} sizes="(max-width: 620px) 44vw, 270px" />
              <ArchiveCaption caption={proof.tanker.caption} />
            </figure>
          </div>
          <div className="field__record">
            <div className="report">
              <span className="report__stamp" aria-hidden="true"><i /><i /><i /></span>
              <h3>{proof.referenceTitle}</h3>
              <p>{proof.referenceBody}</p>
              <SourceLink source={proof.referenceSource} />
            </div>
            {proof.listingBody.trim() || hasSourceLink(proof.listingSource) ? (
              <aside className="field__listing">
                {proof.listingBody.trim() ? <p>{proof.listingBody}</p> : null}
                <SourceLink source={proof.listingSource} />
              </aside>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExtraServices({ other, phone }: { other: Content["other"]; phone: string }) {
  return (
    <section className="extra" data-section="additional" aria-labelledby="extra-title">
      <div className="wrap">
        <h2 id="extra-title">{other.title}</h2>
        <div className="extra__items">
          <article className="equipment">
            <span className="equipment__drawing" aria-hidden="true">
              <i className="equipment__basin" /><i className="equipment__inlet" /><i className="equipment__outlet" />
            </span>
            <div className="equipment__copy">
              <h3>{other.equipmentTitle}</h3>
              <p>{other.equipmentBody}</p>
            </div>
            {other.publicBody ? (
              <aside className="public-service">
                <h3>{other.publicTitle}</h3>
                <p>{other.publicBody}</p>
                <SourceLink source={other.publicSource} />
              </aside>
            ) : null}
          </article>
          <article className="hire">
            <span className="hire__drawing" aria-hidden="true"><i /><b /></span>
            <div>
              <h3>{other.hireTitle}</h3>
              <p>{other.hireBody}</p>
              {other.hireLink ? <PhoneLink className="button button--dark" phone={phone}>{other.hireLink}</PhoneLink> : null}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function History({ history, address }: { history: Content["history"]; address: string }) {
  return (
    <section className="history" data-section="history" aria-labelledby="history-title">
      <div className="wrap history__inner">
        <header className="history__heading">
          <h2 id="history-title">{history.title}</h2>
          {address ? <p className="history__address"><span>{history.addressLabel}</span><strong>{address}</strong></p> : null}
        </header>
        <ol className="chronology">
          {[history.start, history.registration].map((chapter) => (
            <li key={chapter.title}>
              <span className="chronology__year">{chapter.year}</span>
              <h3>{chapter.title}</h3>
              <p>{chapter.body}</p>
            </li>
          ))}
        </ol>
        <SourceLink source={history.source} />
      </div>
    </section>
  );
}

export function Contact({ contact }: { contact: Content["contact"] }) {
  return (
    <section className="dispatch" data-section="contact" aria-labelledby="contact-title">
      <div className="wrap dispatch__inner">
        <div className="dispatch__copy">
          <h2 id="contact-title">{contact.title}</h2>
          <p>{contact.body}</p>
          <div className="dispatch__links">
            {contact.phone ? (
              <PhoneLink className="button button--orange" phone={contact.phoneTel}>
                <span className="sr-only">{contact.phoneLabel}</span>
                <span>{contact.phone}</span>
              </PhoneLink>
            ) : null}
            {contact.email ? (
              <a className="button button--light-line" href={`mailto:${contact.email}`}>
                <span className="glyph glyph--mail" aria-hidden="true" />
                <span className="sr-only">{contact.emailLabel}</span>
                <span>{contact.email}</span>
              </a>
            ) : null}
          </div>
        </div>
        {contact.prompts.length ? (
          <div className="dispatch__note">
            <h3>{contact.promptTitle}</h3>
            <ul>
              {contact.prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
