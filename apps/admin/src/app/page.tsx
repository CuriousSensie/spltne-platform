import { requireAdmin } from "@/lib/admin-session";
import { getDeps } from "@/lib/runtime";
import { effectiveStatus } from "@/lib/services";
import { RequestList, type RequestRow } from "@/components/request-list";
import { SiteList, type SiteRow } from "@/components/site-list";
import { Topbar } from "@/components/topbar";

export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });
const dateTime = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" });
const DAY_MS = 24 * 60 * 60 * 1000;

export default async function Home() {
  const admin = await requireAdmin();
  const deps = await getDeps();
  const sites = (await deps.store.listSites()).filter((s) => s.status !== "deleted");
  const open = await deps.store.listRequests({ status: "open" });
  const visitBySlug = new Map((await deps.store.visitSummaries()).map((v) => [v.slug, v]));
  const now = new Date();
  const rows: SiteRow[] = sites.map((s) => ({
    slug: s.slug,
    businessName: s.businessName,
    host: s.host,
    email: s.contactEmail,
    status: effectiveStatus(s, now),
    expires: fmt.format(s.expiresAt),
    daysLeft: Math.ceil((s.expiresAt.getTime() - now.getTime()) / DAY_MS),
    visits: visitBySlug.get(s.slug)?.visits ?? 0,
    unseenVisits: visitBySlug.get(s.slug)?.unseen ?? 0,
    lastOpened: visitBySlug.get(s.slug)?.lastAt ? dateTime.format(visitBySlug.get(s.slug)!.lastAt!) : null,
    requests: [...new Set(open.filter((r) => r.slug === s.slug).map((r) => r.kind))],
  }));
  const names = new Map(sites.map((s) => [s.slug, s.businessName]));
  const requestRows: RequestRow[] = open
    .filter((r) => names.has(r.slug))
    .map((r) => ({
      id: r.id, slug: r.slug, businessName: names.get(r.slug) ?? r.slug, kind: r.kind, message: r.message,
      when: dateTime.format(r.createdAt), notified: r.notified,
    }));
  const count = (s: SiteRow["status"]) => rows.filter((r) => r.status === s).length;
  const closing = rows.filter((r) => r.status === "live" && r.daysLeft <= 3).length;
  const stats = [
    { label: "Open requests", value: requestRows.length, tone: requestRows.length ? "warn" : "mut" },
    { label: "New opens", value: rows.reduce((n, r) => n + r.unseenVisits, 0), tone: rows.some((r) => r.unseenVisits) ? "acc" : "mut" },
    { label: "Live", value: count("live"), tone: "ok" },
    { label: "Draft", value: count("draft"), tone: "acc" },
    { label: "Closing in 3 days", value: closing, tone: closing ? "warn" : "mut" },
    { label: "Expired", value: count("expired"), tone: count("expired") ? "warn" : "mut" },
  ] as const;
  return (
    <>
      <Topbar admin={admin} />
      <main>
        <div className="page-head">
          <div>
            <h1>Previews</h1>
            <p className="sub">{rows.length} {rows.length === 1 ? "site" : "sites"} in total</p>
          </div>
        </div>
        <dl className="stats" aria-label="Summary">
          {stats.map((s) => (
            <div key={s.label} className="stat" data-tone={s.tone}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
        {requestRows.length > 0 && (
          <section className="card" aria-labelledby="req-h" style={{ marginBottom: "1.5rem" }}>
            <header className="card-head">
              <h2 id="req-h">Needs attention</h2>
              <p className="mut">Clients who pressed Delete or sent their design content from their preview. Open the site to handle the request.</p>
            </header>
            <RequestList rows={requestRows} />
          </section>
        )}
        <SiteList rows={rows} />
      </main>
    </>
  );
}
