import type { Metadata } from "next";
import { Btn } from "@/components/Btn";
import { CtaBand } from "@/components/CtaBand";
import { PageHead } from "@/components/PageHead";
import { ReferenceExplorer } from "@/components/ReferenceExplorer";
import { references, type Sector } from "@/data/references";
import { SLOVENIA } from "@/data/slovenia";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.referencesPage.metaTitle, description: t.referencesPage.metaDescription };
}

const SECTORS: readonly Sector[] = ["javno", "izobrazevanje", "pisarne", "industrija", "trgovina"];

export default async function ReferencesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [t, sp] = await Promise.all([getContent(), searchParams]);
  const p = t.referencesPage;
  const sektor = typeof sp.sektor === "string" ? SECTORS.find((s) => s === sp.sektor) : undefined;
  const kraj = typeof sp.kraj === "string" && SLOVENIA.pins[sp.kraj] ? sp.kraj : undefined;
  return (
    <>
      <PageHead nav={t.nav} trail={t.nav.references} eyebrow={p.eyebrow} title={p.title} lead={p.lead}>
        {p.pdfUrl ? (
          <p style={{ marginTop: "1.5rem" }}>
            <Btn href={p.pdfUrl} variant="ghost" external>
              {p.pdfLabel}
            </Btn>
          </p>
        ) : null}
      </PageHead>
      <section className="section--tight" style={{ paddingBlock: "var(--sp-5)" }}>
        <div className="container">
          <ReferenceExplorer references={references} t={p} initialSector={sektor} initialPlace={kraj} />
          <p className="small" style={{ marginTop: "3rem", maxWidth: "60ch" }}>
            {p.note}
          </p>
        </div>
      </section>
      <CtaBand contact={t.contact} title={p.ctaTitle} primary={p.ctaButton} note={p.ctaBody} />
    </>
  );
}
