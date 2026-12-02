import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Seal } from "@/components/Seal";
import { LOGO } from "@/lib/images";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

/** Kept on iris-900 directly under the closing band. No legal text or links. */
export function Footer({ t }: { t: Content }) {
  const { footer, contact, nav, brand, hero } = t;
  return (
    <footer className="foot on-dark">
      <div className="wrap foot__grid">
        <div className="foot__brand">
          <a className="foot__logo" href={`#${ANCHORS.top}`} aria-label={nav.home}>
            <Image src={LOGO} alt={brand.logoAlt} width={300} height={259} sizes="60px" />
          </a>
          <Seal text={hero.seal} alt={hero.sealAlt} size={84} className="foot__seal" />
          <address className="foot__legal">
            <strong>{footer.company}</strong>
            <span>{footer.address}</span>
            <span>{footer.unit}</span>
            <span>{footer.registry}</span>
          </address>
        </div>
        <nav className="foot__col" aria-labelledby="foot-nav">
          <p id="foot-nav" className="foot__title">
            {footer.navTitle}
          </p>
          <ul>
            {nav.items.map((item) => (
              <li key={item.anchor + item.label}>
                <a href={`#${item.anchor}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="foot__col">
          <p className="foot__title">{footer.contactTitle}</p>
          <ul>
            <li>
              <a href={`tel:${contact.phoneTel}`}>
                <Icon name="phone" size={16} />
                <span>{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer">
                {contact.facebookLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap foot__bottom">
        <p>{footer.copy}</p>
      </div>
    </footer>
  );
}
