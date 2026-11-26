import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { ROUTES } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Footer({ t }: { t: Content }) {
  const { footer, contact, brand, nav } = t;
  const year = new Date().getFullYear();
  return (
    <footer className="footer band">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link className="logo" href={ROUTES.home} aria-label={brand.homeLabel}>
              <LogoMark className="logo__mark" />
              <span className="logo__word">{brand.name.toUpperCase()}</span>
            </Link>
            <p className="prose" style={{ marginTop: "1.25rem", maxWidth: "32ch" }}>
              {footer.tagline}
            </p>
          </div>
          <div>
            <h2>{footer.navTitle}</h2>
            <ul>
              <li>
                <Link href={ROUTES.services}>{nav.services}</Link>
              </li>
              <li>
                <Link href={ROUTES.references}>{nav.references}</Link>
              </li>
              <li>
                <Link href={ROUTES.about}>{nav.about}</Link>
              </li>
              <li>
                <Link href={ROUTES.careers}>{nav.careers}</Link>
              </li>
              <li>
                <Link href={ROUTES.contact}>{nav.contact}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>{footer.contactTitle}</h2>
            <address>
              <strong>{brand.legalName}</strong>
              <br />
              {contact.street}
              <br />
              {contact.city}
              <br />
              <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
              <br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
          </div>
          <div>
            <h2>{footer.legalTitle}</h2>
            <ul>
              <li>
                <Link href={ROUTES.terms}>{footer.terms}</Link>
              </li>
              <li>
                <Link href={ROUTES.privacy}>{footer.privacy}</Link>
              </li>
              <li>
                <a href={footer.staffUrl} rel="noopener noreferrer" target="_blank">
                  {footer.staff}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__base">
          <span>
            © {year} {brand.name}. {footer.rights}
          </span>
          <a href="#top">{footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
