import Image from "next/image";
import { Btn } from "@/components/Btn";
import { Icon } from "@/components/Icon";
import { MobileMenu } from "@/components/MobileMenu";
import { LOGO } from "@/lib/images";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  nav: Content["nav"];
  contact: Content["contact"];
  brand: Content["brand"];
}

/** Sticky header, fixed height. The hairline and shadow appear via ScrollHairline (an IntersectionObserver sentinel). */
export function Header({ nav, contact, brand }: Props) {
  const tel = `tel:${contact.phoneTel}`;
  return (
    <header className="hdr" data-hdr>
      <div className="hdr__in wrap">
        <a className="hdr__logo" href={`#${ANCHORS.top}`} aria-label={nav.home}>
          <Image src={LOGO} alt={brand.logoAlt} width={300} height={259} priority sizes="60px" />
        </a>
        <nav className="hdr__nav" aria-label={nav.main}>
          <ul>
            {nav.items.map((item) => (
              <li key={item.anchor + item.label}>
                <a href={`#${item.anchor}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hdr__act">
          <a className="hdr__tel" href={tel} aria-label={nav.call}>
            <Icon name="phone" size={18} />
            <span>{contact.phoneDisplay}</span>
          </a>
          <Btn href={`#${ANCHORS.inquiry}`}>{nav.cta}</Btn>
        </div>
        <MobileMenu
          nav={nav}
          phoneDisplay={contact.phoneDisplay}
          phoneTel={contact.phoneTel}
          logoAlt={brand.logoAlt}
        />
      </div>
    </header>
  );
}
