import Link from "next/link";
import { notFound } from "next/navigation";
import { disable, extend } from "@/actions";
import { AccessPanel } from "@/components/access-panel";
import { requireAdmin } from "@/lib/admin-session";
import { getDeps } from "@/lib/runtime";
import { effectiveStatus } from "@/lib/services";

export const dynamic = "force-dynamic";
const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short" });

export default async function SitePage({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  const deps = await getDeps();
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") notFound();
  const content = await deps.store.getContent(slug);
  return (
    <main>
      <p><Link href="/">← All previews</Link></p>
      <h1>{site.businessName}</h1>
      <p>
        <a href={`https://${site.host}`} target="_blank" rel="noreferrer">{site.host}</a>{" "}
        <span className="badge">{effectiveStatus(site)}</span>
      </p>
      <p>Client: {site.contactEmail}<br />Expires: {fmt.format(site.expiresAt)}</p>
      <div className="row">
        <form action={extend.bind(null, slug)}><button className="secondary">Extend by 14 days</button></form>
        <form action={disable.bind(null, slug)}><button className="danger">Disable</button></form>
        <Link href={`/sites/${slug}/content`}>{content ? "Edit texts →" : "Texts (not synced yet)"}</Link>
      </div>
      <h2>Client access</h2>
      <p>Generates a new password and code and emails them to the client. The old password and code stop working immediately.</p>
      <AccessPanel slug={slug} />
    </main>
  );
}
