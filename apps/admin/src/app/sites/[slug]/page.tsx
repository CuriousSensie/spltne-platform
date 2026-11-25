import Link from "next/link";
import { notFound } from "next/navigation";
import { disable, extend } from "@/actions";
import { AccessPanel } from "@/components/access-panel";
import { ConfirmButton } from "@/components/confirm-button";
import { CopyButton } from "@/components/copy-button";
import { IconExternal } from "@/components/icons";
import { SubmitButton } from "@/components/submit-button";
import { Topbar } from "@/components/topbar";
import { requireAdmin } from "@/lib/admin-session";
import { getDeps } from "@/lib/runtime";
import { effectiveStatus } from "@/lib/services";

export const dynamic = "force-dynamic";
const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short" });
const DAY_MS = 24 * 60 * 60 * 1000;

export default async function SitePage({ params }: { params: Promise<{ slug: string }> }) {
  const admin = await requireAdmin();
  const { slug } = await params;
  const deps = await getDeps();
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") notFound();
  const content = await deps.store.getContent(slug);
  const status = effectiveStatus(site);
  const daysLeft = Math.ceil((site.expiresAt.getTime() - Date.now()) / DAY_MS);
  const closing = status === "live" && daysLeft <= 3;

  return (
    <>
      <Topbar admin={admin} />
      <main>
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Previews</Link><span aria-hidden="true">/</span><span>{site.businessName}</span></nav>
        <div className="page-head">
          <div>
            <h1>{site.businessName}</h1>
            <p className="sub">
              <span className="chip" data-s={status}>{status}</span>
              <a href={`https://${site.host}`} target="_blank" rel="noreferrer" className="row" style={{ gap: ".3rem" }}>{site.host}<IconExternal /></a>
            </p>
          </div>
          <Link href={`/sites/${slug}/content`} className="btn" aria-disabled={!content}>{content ? "Edit texts" : "Texts not synced yet"}</Link>
        </div>

        <div className="detail">
          <div>
            <section className="block">
              <h2>Client access</h2>
              <p className="mut">Create or rotate the password for this preview. It is shown once, next to the email address on record. Nothing is sent to the client.</p>
              <AccessPanel slug={slug} />
            </section>
          </div>

          <aside>
            <section className="block">
              <h2 className="sr">Details</h2>
              <dl className="facts">
                <div>
                  <dt>Client email</dt>
                  <dd className="copyline"><span>{site.contactEmail}</span><CopyButton value={site.contactEmail} label="Copy client email" /></dd>
                </div>
                <div>
                  <dt>Expires</dt>
                  <dd>
                    {fmt.format(site.expiresAt)}
                    <br />
                    <span className={closing || status === "expired" ? "warn-text" : "mut"}>
                      {status === "expired" ? "Expired" : daysLeft <= 0 ? "Expires today" : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Created</dt>
                  <dd>{fmt.format(site.createdAt)}</dd>
                </div>
              </dl>
            </section>

            <section className="block">
              <h2>Lifetime</h2>
              <div className="stack" style={{ marginTop: ".75rem" }}>
                <form action={extend.bind(null, slug)}><SubmitButton className="secondary" pendingLabel="Extending…">Extend by 14 days</SubmitButton></form>
                <ConfirmButton
                  action={disable.bind(null, slug)}
                  label="Disable preview"
                  warning="The client is locked out right away. You can bring it back with Extend."
                  confirmLabel="Disable"
                  pendingLabel="Disabling…"
                />
              </div>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
