import Link from "next/link";
import { logout } from "@/actions";
import { requireAdmin } from "@/lib/admin-session";
import { getDeps } from "@/lib/runtime";
import { effectiveStatus } from "@/lib/services";

export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });

export default async function Home() {
  const admin = await requireAdmin();
  const sites = await (await getDeps()).store.listSites();
  return (
    <main>
      <header className="top">
        <strong>Spletne admin</strong>
        <form action={logout} className="row"><span>{admin}</span><button className="secondary">Log out</button></form>
      </header>
      <h1>Previews ({sites.length})</h1>
      <table>
        <thead><tr><th>Business</th><th>Address</th><th>Status</th><th>Expires</th></tr></thead>
        <tbody>
          {sites.map((s) => (
            <tr key={s.slug}>
              <td><Link href={`/sites/${s.slug}`}>{s.businessName}</Link></td>
              <td>{s.host}</td>
              <td><span className="badge">{effectiveStatus(s)}</span></td>
              <td>{fmt.format(s.expiresAt)}</td>
            </tr>
          ))}
          {sites.length === 0 && <tr><td colSpan={4}>No previews yet.</td></tr>}
        </tbody>
      </table>
    </main>
  );
}
