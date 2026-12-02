import { Glint } from "@/components/Glint";
import { LogoMark } from "@/components/LogoMark";
import { ANCHORS, anchor } from "@/lib/site";
import type { Content } from "@/lib/types";

export function Footer({ t }: { t: Content }) {
  const { contact, footer, nav, brand } = t;
  return (
    <footer className="footer" data-surface="navy-950">
      <div className="container footer__in">
        <div className="footer__row footer__row--brand">
          <LogoMark brand={brand} />
          <p className="footer__blurb">{footer.blurb}</p>
        </div>
        <ul className="footer__row footer__row--contact">
          <li>{contact.company}</li>
          <li>
            {contact.street}, {contact.city}
          </li>
          <li>
            <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
          <li>
            <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer">
              {contact.facebookLabel} <span aria-hidden="true">→</span>
              <span className="sr-only"> {nav.newTab}</span>
            </a>
          </li>
        </ul>
        <div className="footer__row footer__row--end">
          <p>{footer.copyright}</p>
          <a className="footer__top" href={anchor(ANCHORS.top)}>
            {nav.backToTop} <Glint size={10} />
          </a>
        </div>
      </div>
    </footer>
  );
}
