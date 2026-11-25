import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { getContent } from "@/lib/content";
import { readingMinutes } from "@/lib/reading";
import { ARTICLES, articleHref } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.blog.metaTitle, description: t.blog.metaDescription };
}

export default async function BlogPage() {
  const t = await getContent();
  const b = t.blog;
  return (
    <>
      <PageHead eyebrow={b.eyebrow} title={b.title} lead={b.lead} homeLabel={t.nav.breadcrumbHome} current={t.nav.blog} />
      <section className="section--tight" style={{ paddingBottom: "var(--space-l)" }}>
        <div className="container posts">
          {ARTICLES.map((meta, i) => {
            const a = b.articles[i];
            if (!a) return null;
            return (
              <Link
                key={meta.slug}
                href={articleHref(meta.slug)}
                className={`post${i === 0 ? " post--lead" : ""}`}
                data-reveal
                style={{ "--d": `${(i % 2) * 120}ms` } as React.CSSProperties}
              >
                <Photo k={meta.photo} alt={a.photoAlt} sizes={i === 0 ? "(min-width: 900px) 58vw, 100vw" : "(min-width: 900px) 46vw, 100vw"} />
                <div style={{ display: "grid", gap: "1rem" }}>
                  <div className="post__meta">
                    <b>{a.category}</b>
                    <span>
                      {readingMinutes(a)} {b.readTime}
                    </span>
                  </div>
                  <h3>{a.title}</h3>
                  <p>{a.excerpt}</p>
                  <span className="link" style={{ width: "fit-content", fontWeight: 600 }}>
                    {b.read} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <CtaBand t={t.cta} contact={t.contact} forms={t.form} />
    </>
  );
}
