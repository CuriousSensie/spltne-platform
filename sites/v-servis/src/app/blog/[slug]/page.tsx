import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { getContent } from "@/lib/content";
import { readingMinutes } from "@/lib/reading";
import { ARTICLES, articleHref, quoteHref, ROUTES } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const idx = ARTICLES.findIndex((a) => a.slug === slug);
  const t = await getContent();
  const a = t.blog.articles[idx];
  if (!a) return {};
  return { title: a.metaTitle, description: a.metaDescription };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const idx = ARTICLES.findIndex((a) => a.slug === slug);
  const meta = ARTICLES[idx];
  const t = await getContent();
  const a = t.blog.articles[idx];
  if (!meta || !a) notFound();
  const b = t.blog;
  const related = ARTICLES.flatMap((m, i) => (i === idx ? [] : [{ m, a: b.articles[i] }])).filter(
    (r): r is { m: (typeof ARTICLES)[number]; a: NonNullable<(typeof b.articles)[number]> } => r.a !== undefined,
  );
  const long = a.sections.length >= 3;

  return (
    <>
      <PageHead
        eyebrow={a.category}
        title={{ before: a.title }}
        homeLabel={t.nav.breadcrumbHome}
        crumbs={[{ href: ROUTES.blog, label: t.nav.blog }]}
        current={a.title}
        size="l"
      >
        <p className="small muted">
          {readingMinutes(a)} {b.readTime}
        </p>
      </PageHead>
      <div className="container">
        <Photo k={meta.photo} alt={a.photoAlt} sizes="(min-width: 1480px) 1380px, 100vw" className="wide-photo" priority reveal />
      </div>

      <div className="container article__layout">
        {long ? (
          <nav className="toc" aria-label={b.toc}>
            <span className="eyebrow">{b.toc}</span>
            <ol>
              {a.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#s${i + 1}`}>{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
        ) : (
          <div />
        )}
        <article className="article__body">
          <p className="lead">{a.intro}</p>
          {a.sections.map((s, i) => (
            <section className="asection" id={`s${i + 1}`} key={s.heading} data-reveal>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.bullets.length > 0 ? (
                <ul>
                  {s.bullets.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <p className="article__closing">{a.closing}</p>
        </article>
      </div>

      <section className="section surface" aria-label={b.related}>
        <div className="container">
          <span className="eyebrow">{b.related}</span>
          <div className="posts" style={{ marginTop: "2rem" }}>
            {related.map(({ m, a: ra }) => (
              <Link key={m.slug} href={articleHref(m.slug)} className="post">
                <Photo k={m.photo} alt={ra.photoAlt} sizes="(min-width: 900px) 46vw, 100vw" />
                <div className="post__meta">
                  <b>{ra.category}</b>
                  <span>
                    {readingMinutes(ra)} {b.readTime}
                  </span>
                </div>
                <h3>{ra.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta on-dark" aria-labelledby="acta-h">
        <div className="container cta__inner">
          <div data-reveal>
            <h2 id="acta-h" className="display t-l">
              {b.ctaTitle}
            </h2>
            <p className="lead" style={{ marginTop: "1.25rem" }}>
              {b.ctaBody}
            </p>
          </div>
          <div className="cta__actions" data-reveal>
            <div className="cta__row">
              <Link className="btn" href={quoteHref()}>
                {b.cta}
              </Link>
            </div>
            <a className="cta__phone" href={`tel:${t.contact.phoneTel}`}>
              {t.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
