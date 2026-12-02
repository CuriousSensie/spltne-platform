import { Logo } from "@/components/Logo";
import { HOME_HREF, JOBS_HREF, NAV_SECTIONS, anchor } from "@/data/site";
import type { Content } from "@/lib/types";

export function Footer({ t }: { t: Content }) {
  const { footer, brand, contact, nav } = t;
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo brand={brand} asLink={false} size={64} />
          <p>{footer.tagline}</p>
        </div>
        <nav aria-label={footer.navTitle}>
          <h2 className="footer__title">{footer.navTitle}</h2>
          <ul role="list">
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a href={anchor(id)}>{nav[id]}</a>
              </li>
            ))}
            <li>
              <a href={JOBS_HREF}>{footer.jobsLink}</a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="footer__title">{footer.contactTitle}</h2>
          <address>
            <p>
              {contact.street}
              <br />
              {contact.city}
            </p>
            <p>
              <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
              <br />
              <a href={`tel:${contact.mobileTel}`}>{contact.mobileDisplay}</a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </address>
        </div>
        <div>
          <h2 className="footer__title">{footer.companyTitle}</h2>
          <p className="footer__legal">{brand.legalName}</p>
          <dl className="footer__reg">
            <div>
              <dt>{footer.regLabel}</dt>
              <dd>{footer.regValue}</dd>
            </div>
            <div>
              <dt>{footer.taxLabel}</dt>
              <dd>{footer.taxValue}</dd>
            </div>
            <div>
              <dt>{footer.vatLabel}</dt>
              <dd>{footer.vatValue}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>
          © {year} {footer.rights}
        </p>
        <a href={HOME_HREF}>{footer.top} ↑</a>
      </div>
    </footer>
  );
}
