import type { Metadata } from "next";
import Link from "next/link";
import { Title } from "@/components/Title";
import { getContent } from "@/lib/content";
import { quoteHref, ROUTES } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return { title: t.notFound.metaTitle };
}

export default async function NotFound() {
  const t = await getContent();
  const n = t.notFound;
  return (
    <div className="container nf">
      <p className="nf__code" aria-hidden="true">
        404
      </p>
      <span className="eyebrow">{n.eyebrow}</span>
      <h1 className="display t-l">
        <Title t={n.title} />
      </h1>
      <p className="lead">{n.body}</p>
      <div className="nf__links">
        <Link className="btn" href={ROUTES.home}>
          {n.home}
        </Link>
        <Link className="btn btn--ghost" href={ROUTES.services}>
          {n.services}
        </Link>
        <a className="btn btn--ghost" href={`tel:${t.contact.phoneTel}`}>
          {t.contact.callButton}
        </a>
        <Link className="btn btn--ghost" href={quoteHref()}>
          {t.nav.quote}
        </Link>
      </div>
    </div>
  );
}
