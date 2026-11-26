import Link from "next/link";
import { Illustration, type IlloKind } from "@/components/Illustration";
import { Photo } from "@/components/Photo";
import type { ImgKey } from "@/lib/images";
import type { Content } from "@/lib/types";

const MEDIA: readonly { photo: ImgKey; illo: IlloKind; position: string }[] = [
  { photo: "lobby", illo: "stairs", position: "50% 60%" },
  { photo: "glassFacade", illo: "window", position: "50% 30%" },
];

/** Image-led service rows, shared by Home and the services overview. */
export function ServiceRows({ services, media, as: Heading = "h3" }: { services: Content["services"]; media: Content["media"]; as?: "h2" | "h3" }) {
  return (
    <div className="svcx">
      {services.items.map((s, i) => {
        const m = MEDIA[i] ?? MEDIA[0];
        if (!m) return null;
        return (
          <article key={s.href} className={`svcx__row ${i % 2 ? "svcx__row--flip" : ""}`}>
            <div className="svcx__media">
              <Photo name={m.photo} alt={media[m.photo]} ratio="4 / 3" sizes="(min-width: 960px) 50vw, 92vw" position={m.position} />
              <div className="svcx__illo">
                <Illustration kind={m.illo} />
              </div>
            </div>
            <div className="svcx__body rv">
              <p className="num" style={{ fontSize: "clamp(3rem, 2rem + 3vw, 5rem)" }} aria-hidden="true">
                {s.n}
              </p>
              <Heading className="display t-h2" style={{ marginTop: "0.75rem" }}>
                <Link href={s.href}>{s.name}</Link>
              </Heading>
              <p className="prose" style={{ marginTop: "1rem" }}>
                {s.summary}
              </p>
              <ul className="svc__sub" style={{ marginTop: "1.5rem" }}>
                {s.subs.map((sub) => (
                  <li key={sub.anchor}>
                    <Link href={sub.anchor}>
                      <span>{sub.name}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
