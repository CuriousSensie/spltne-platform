import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentEditor } from "@/components/content-editor";
import { requireAdmin } from "@/lib/admin-session";
import { getDeps } from "@/lib/runtime";

export const dynamic = "force-dynamic";

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  const deps = await getDeps();
  const [site, content] = await Promise.all([deps.store.getSiteBySlug(slug), deps.store.getContent(slug)]);
  if (!site) notFound();
  return (
    <main>
      <p><Link href={`/sites/${slug}`}>← {site.businessName}</Link></p>
      <h1>Besedila</h1>
      {content ? (
        <ContentEditor slug={slug} schema={content.schemaJson} initial={content.draft ?? content.defaults} />
      ) : (
        <p className="msg">Besedila še niso sinhronizirana. Zaženite sinhronizacijo iz orodja za nove strani.</p>
      )}
    </main>
  );
}
