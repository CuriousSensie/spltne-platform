import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.png";
import { ROUTES, SERVICES, serviceHref } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Footer({ t }: { t: Content }) {
  const nav = [
    { href: ROUTES.about, label: t.nav.about },
    { href: ROUTES.services, label: t.nav.services },
    { href: ROUTES.process, label: t.nav.process },
    { href: ROUTES.blog, label: t.nav.blog },
    { href: ROUTES.contact, label: t.nav.contact },
  ];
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
            <h2>{t.footer.navHeading}</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t.footer.servicesHeading}</h2>
            <ul>
              {SERVICES.map((s, i) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)}>{t.services.items[i]?.name}</Link>
                </li>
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
              <Link href={ROUTES.terms}>{t.footer.terms}</Link>
            </li>
            <li>
              <Link href={ROUTES.privacy}>{t.footer.privacy}</Link>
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
