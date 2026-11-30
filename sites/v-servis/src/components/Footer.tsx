import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { ROUTES, SERVICES } from "@/lib/site";
import type { Content } from "@/lib/types";

/** Brand, the services as plain text (their pages were removed), contact. No legal links: the client's own terms and privacy policy are added later, with the client. */
export function Footer({ t }: { t: Content }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link href={ROUTES.home} className="footer__logo" aria-label={t.nav.home}>
              <Image src={logo} alt="" height={104} />
            </Link>
            <p className="footer__blurb">{t.footer.blurb}</p>
          </div>
          <div>
            <h2>{t.footer.servicesHeading}</h2>
            <ul>
              {SERVICES.map((s, i) => (
                <li key={s.slug}>{t.services.items[i]?.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t.footer.contactHeading}</h2>
            <address>
              {t.contact.company}
              <br />
              {t.contact.street}
              <br />
              {t.contact.city}
              <br />
              <a href={`tel:${t.contact.phoneTel}`}>{t.contact.phoneDisplay}</a>
              <br />
              <a href={`mailto:${t.contact.email}`}>{t.contact.email}</a>
            </address>
          </div>
        </div>
        <div className="footer__base">
          <span>{t.footer.copyright}</span>
          <ul>
            <li>
              <Link href={ROUTES.blog}>{t.nav.blog}</Link>
            </li>
            <li>
              <a href="#top">{t.nav.backToTop}</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
