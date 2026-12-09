import Image from "next/image";
import logo from "@/assets/logo.png";
import type { Content } from "@/lib/types";
import { PhoneIcon } from "./Icons";

/** Minimal header: logo and one call button. No navigation menu on template sites. */
export function Header({ t }: { t: Content }) {
  return (
    <header className="header">
      <div className="wrap header__row">
        <a className="header__brand" href="/" aria-label={t.brand.name}>
          <Image src={logo} alt={t.brand.logoAlt} height={50} style={{ width: "auto" }} priority />
        </a>
        <a className="btn btn--leaf btn--sm" href={`tel:${t.contact.phoneTel}`}>
          <PhoneIcon />
          <span>
            {t.brand.callLabel} <strong>{t.contact.phoneDisplay}</strong>
          </span>
        </a>
      </div>
    </header>
  );
}
