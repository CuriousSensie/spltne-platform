import { PageHead } from "@/components/PageHead";
import type { Content } from "@/lib/types";

interface Page {
  eyebrow: string;
  title: string;
  updated: string;
  review: string;
  sections: readonly { heading: string; body: readonly string[] }[];
}

/** Long-form legal text. The review notice is shown until the client's lawyer has signed the text off (HANDOFF.md). */
export function LegalPage({ page, nav }: { page: Page; nav: Content["nav"] }) {
  return (
    <>
      <PageHead nav={nav} trail={page.title} eyebrow={page.eyebrow} title={{ before: page.title }}>
        <p className="small" style={{ marginTop: "1.5rem" }}>
          {page.updated}
        </p>
      </PageHead>
      <section className="section--tight" style={{ paddingBlock: "var(--sp-5)" }}>
        <div className="container grid12">
          <div className="notice" style={{ gridColumn: "1 / -1", marginBottom: "3rem" }}>
            {page.review}
          </div>
          <div className="prose" style={{ gridColumn: "1 / span 8", maxWidth: "70ch" }}>
            {page.sections.map((s) => (
              <section key={s.heading} style={{ marginTop: "2.5rem" }}>
                <h2 className="display t-h3">{s.heading}</h2>
                {s.body.map((para) => (
                  <p key={para} style={{ marginTop: "0.9rem" }}>
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
