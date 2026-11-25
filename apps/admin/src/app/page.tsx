import { requireAdmin } from "@/lib/admin-session";
import { getDeps } from "@/lib/runtime";
import { effectiveStatus } from "@/lib/services";
import { SiteList, type SiteRow } from "@/components/site-list";
import { Topbar } from "@/components/topbar";

export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });
const DAY_MS = 24 * 60 * 60 * 1000;

export default async function Home() {
  const admin = await requireAdmin();
  const sites = (await (await getDeps()).store.listSites()).filter((s) => s.status !== "deleted");
  const now = new Date();
  const rows: SiteRow[] = sites.map((s) => ({
    slug: s.slug,
    businessName: s.businessName,
    host: s.host,
    email: s.contactEmail,
    status: effectiveStatus(s, now),
    expires: fmt.format(s.expiresAt),
    daysLeft: Math.ceil((s.expiresAt.getTime() - now.getTime()) / DAY_MS),
  }));
  return (
    <>
      <Topbar admin={admin} />
      <main>
        <div className="page-head">
          <div>
            <h1>Previews</h1>
            <p className="sub">{rows.length} {rows.length === 1 ? "site" : "sites"}</p>
          </div>
        </div>
        <SiteList rows={rows} />
      </main>
    </>
  );
}
