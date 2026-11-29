import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentEditor } from "@/components/content-editor";
import { IconExternal } from "@/components/icons";
import { SiteTabs } from "@/components/site-tabs";
import { Topbar } from "@/components/topbar";
import { conformToSchema, type JsonSchema } from "@/lib/content-model";
import { requireAdmin } from "@/lib/admin-session";
import { getDeps } from "@/lib/runtime";

export const dynamic = "force-dynamic";

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const admin = await requireAdmin();
  const { slug } = await params;
  const deps = await getDeps();
  const [site, content] = await Promise.all([deps.store.getSiteBySlug(slug), deps.store.getContent(slug)]);
  if (!site || site.status === "deleted") notFound();
  return (
    <>
      <Topbar admin={admin} />
      <main className="wide">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Previews</Link><span aria-hidden="true">/</span>
          <Link href={`/sites/${slug}`}>{site.businessName}</Link><span aria-hidden="true">/</span>
          <span>Texts</span>
        </nav>
        <div className="page-head">
          <div>
            <h1>Texts</h1>
          </div>
          <a href={`https://${site.host}`} target="_blank" rel="noreferrer" className="btn secondary">View site<IconExternal /></a>
        </div>
        <SiteTabs slug={slug} current="texts" />
        {content ? (
          <ContentEditor
            slug={slug}
            schema={content.schemaJson}
            initial={content.draft == null ? content.defaults : conformToSchema(content.schemaJson as JsonSchema, content.draft, content.defaults)}
            defaults={content.defaults}
            published={content.published}
          />
        ) : (
          <p className="msg">The texts have not been synced yet. Run <code>spletne sync-schema {slug}</code> for this site.</p>
        )}
      </main>
    </>
  );
}
