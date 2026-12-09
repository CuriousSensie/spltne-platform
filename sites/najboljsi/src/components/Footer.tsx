import Image from "next/image";
import logo from "@/assets/logo.png";
import type { Content } from "@/lib/types";
import { Drip } from "./Icons";

/** No legal text or links: the client supplies those (platform rule). */
export function Footer({ t }: { t: Content }) {
  const d = t.contact;
  return (
    <footer className="footer">
      <Drip className="footer__drip" />
      <div className="wrap footer__row">
        <div className="footer__brand">
          <Image src={logo} alt={t.brand.logoAlt} height={40} />
        </div>
        <div className="footer__text">
          <p>© {t.footer.line}</p>
          <p>
            {d.street}, {d.city}
            {" · "}
            <a href={`tel:${d.phoneTel}`}>{d.phoneDisplay}</a>
            {d.email ? (
              <>
                {" · "}
                <a href={`mailto:${d.email}`}>{d.email}</a>
              </>
            ) : null}
            {d.facebookUrl ? (
              <>
                {" · "}
                <a href={d.facebookUrl} rel="noopener noreferrer" target="_blank">{d.facebookLabel}</a>
              </>
            ) : null}
          </p>
        </div>
      </div>
    </footer>
  );
}
