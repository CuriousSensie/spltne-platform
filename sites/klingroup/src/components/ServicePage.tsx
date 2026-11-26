import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Illustration, type IlloKind } from "@/components/Illustration";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import type { ImgKey } from "@/lib/images";
import type { Content } from "@/lib/types";

const SECTION_MEDIA: Record<string, { photo: ImgKey; illo: IlloKind; position: string }> = {
  "stanovanjske-stavbe": { photo: "stairGlass", illo: "stairs", position: "50% 40%" },
  "poslovni-prostori": { photo: "office", illo: "desk", position: "40% 50%" },
  "okna-in-zaluzije": { photo: "glassFacade", illo: "window", position: "50% 30%" },
  "talne-obloge-in-oblazinjeno-pohistvo": { photo: "textile", illo: "sofa", position: "50% 50%" },
  "vzdrzevanje-talnih-oblog": { photo: "parquetLight", illo: "floor", position: "60% 60%" },
};

interface Props {
  page: Content["daily"];
  t: Content;
}

/** Shared layout of the two service pages: anchor chips, one image-led block per sub-offering, cross-link, CTA. */
export function ServicePage({ page, t }: Props) {
  const { servicesLabels: L, media, nav, contact } = t;
  return (
    <>
      <PageHead nav={nav} trail={nav.services} eyebrow={page.eyebrow} title={page.title} lead={page.lead}>
        <nav aria-label={L.onThisPage} style={{ marginTop: "2rem" }}>
          <ul className="chips">
            {page.sections.map((s) => (
              <li key={s.id}>
                <a className="chip" href={`#${s.id}`} style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      <div className="section">
        <div className="container svcx" style={{ gap: "clamp(4rem, 8vw, 8rem)" }}>
          {page.sections.map((s, i) => {
            const m = SECTION_MEDIA[s.id] ?? SECTION_MEDIA["poslovni-prostori"];
            if (!m) return null;
            return (
              <section key={s.id} id={s.id} className={`svcx__row ${i % 2 ? "svcx__row--flip" : ""}`} aria-labelledby={`${s.id}-t`}>
                <div className="svcx__media">
                  <Photo name={m.photo} alt={media[m.photo]} ratio="4 / 3" sizes="(min-width: 960px) 50vw, 92vw" position={m.position} />
                  <div className="svcx__illo">
                    <Illustration kind={m.illo} />
                  </div>
                </div>
                <div className="svcx__body rv">
                  <p className="eyebrow">{L.forWhom}</p>
                  <p className="small" style={{ marginTop: "0.5rem" }}>
                    {s.forWhom}
                  </p>
                  <h2 id={`${s.id}-t`} className="display t-h2" style={{ marginTop: "1.25rem" }}>
                    {s.name}
                  </h2>
                  <p className="prose" style={{ marginTop: "1.25rem" }}>
                    {s.body}
                  </p>
                  <p className="eyebrow" style={{ marginTop: "2rem" }}>
                    {L.included}
                  </p>
                  <ul className="facts" style={{ gridTemplateColumns: "1fr", marginTop: "0.75rem" }}>
                    {s.included.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <p className="eyebrow" style={{ marginTop: "2rem" }}>
                    {L.schedule}
                  </p>
                  <p className="prose" style={{ marginTop: "0.5rem" }}>
                    {s.schedule}
                  </p>
                </div>
              </section>
            );
          })}
        </div>
        <div className="container" style={{ marginTop: "var(--sp-5)" }}>
          <hr className="hairline" />
          <p style={{ paddingBlock: "2rem" }}>
            <span className="small">{page.otherTitle} </span>
            <Link className="link-arrow" href={page.otherHref}>
              {page.otherName} →
            </Link>
          </p>
        </div>
      </div>

      <CtaBand contact={contact} title={L.ctaTitle} primary={L.ctaButton} note={L.ctaNote} />
    </>
  );
}
