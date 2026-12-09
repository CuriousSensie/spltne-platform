import Image from "next/image";
import logo from "@/assets/logo.png";
import type { Content } from "@/lib/types";

/** No legal text or links: the client supplies those (platform rule). */
export function Footer({ t }: { t: Content }) {
  const d = t.contact;
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span className="footer__logo">
          <Image src={logo} alt={t.brand.logoAlt} height={36} style={{ width: "auto" }} />
        </span>
        <p>
          © {t.footer.line}
          <br />
          {t.footer.legal}
        </p>
        <p>
          <a href={`tel:${d.phoneTel}`}>{d.phoneDisplay}</a>
          {" · "}
          <a href={`mailto:${d.email}`}>{d.email}</a>
          {d.facebookUrl ? (
            <>
              {" · "}
              <a href={d.facebookUrl} rel="noopener noreferrer" target="_blank">{d.facebookLabel}</a>
            </>
          ) : null}
        </p>
      </div>
    </footer>
  );
}
