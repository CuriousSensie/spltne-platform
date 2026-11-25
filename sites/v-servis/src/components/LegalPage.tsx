import { PageHead } from "./PageHead";
import type { Content } from "@/lib/types";

export function LegalPage({ page, homeLabel }: { page: Content["terms"]; homeLabel: string }) {
  return (
    <>
      <PageHead eyebrow={page.eyebrow} title={page.title} lead={page.intro} homeLabel={homeLabel} size="l" />
      <div className="container">
        <div className="legal">
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
