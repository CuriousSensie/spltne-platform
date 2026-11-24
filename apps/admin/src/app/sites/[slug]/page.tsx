import Link from "next/link";
import { notFound } from "next/navigation";
import { disable, extend } from "@/actions";
import { AccessPanel } from "@/components/access-panel";
import { requireAdmin } from "@/lib/admin-session";
import { getDeps } from "@/lib/runtime";
import { effectiveStatus } from "@/lib/services";

export const dynamic = "force-dynamic";
const fmt = new Intl.DateTimeFormat("sl-SI", { dateStyle: "long", timeStyle: "short" });

export default async function SitePage({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  const deps = await getDeps();
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") notFound();
  const content = await deps.store.getContent(slug);
  return (
    <main>
      <p><Link href="/">← Vsi predogledi</Link></p>
      <h1>{site.businessName}</h1>
      <p>
        <a href={`https://${site.host}`} target="_blank" rel="noreferrer">{site.host}</a>{" "}
        <span className="badge">{effectiveStatus(site)}</span>
      </p>
      <p>Stranka: {site.contactEmail}<br />Poteče: {fmt.format(site.expiresAt)}</p>
      <div className="row">
        <form action={extend.bind(null, slug)}><button className="secondary">Podaljšaj za 14 dni</button></form>
        <form action={disable.bind(null, slug)}><button className="danger">Onemogoči</button></form>
        <Link href={`/sites/${slug}/content`}>{content ? "Uredi besedila →" : "Besedila (še niso sinhronizirana)"}</Link>
      </div>
      <h2>Dostop za stranko</h2>
      <p>Ustvari novo geslo in kodo ter ju pošlje stranki. Staro geslo in koda takoj prenehata veljati.</p>
      <AccessPanel slug={slug} />
    </main>
  );
}
