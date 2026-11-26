import Link from "next/link";
import type { Content } from "@/lib/types";

/** Numbered editorial index of services. The whole row is clickable; sub-offerings deep-link to anchors. */
export function ServiceIndex({ services }: { services: Content["services"] }) {
  return (
    <div className="svc">
      {services.items.map((s, i) => (
        <article key={s.href} className="svc__row rv" style={{ ["--i" as string]: i }}>
          <span className="svc__n" aria-hidden="true">
            {s.n}
          </span>
          <div>
            <h3 className="display t-h2 svc__title">
              <Link href={s.href}>{s.name}</Link>
            </h3>
            <p className="prose" style={{ marginTop: "1.25rem" }}>
              {s.summary}
            </p>
          </div>
          <ul className="svc__sub">
            {s.subs.map((sub) => (
              <li key={sub.anchor}>
                <Link href={sub.anchor}>
                  <span>{sub.name}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
