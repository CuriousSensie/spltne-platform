import Link from "next/link";
import { notFound } from "next/navigation";
import { disable, extend } from "@/actions";
import { AccessPanel } from "@/components/access-panel";
import { ConfirmButton } from "@/components/confirm-button";
import { CopyButton } from "@/components/copy-button";
import { IconExternal } from "@/components/icons";
import { SiteRequests } from "@/components/site-requests";
import { SiteVisits } from "@/components/site-visits";
import { SiteTabs } from "@/components/site-tabs";
import { SubmitButton } from "@/components/submit-button";
import { Topbar } from "@/components/topbar";
import { requireAdmin } from "@/lib/admin-session";
import { deleteByDate } from "@/lib/requests";
import { getDeps } from "@/lib/runtime";
import { EXTEND_DAYS_MAX, PREVIEW_DAYS, effectiveStatus } from "@/lib/services";

export const dynamic = "force-dynamic";
const dateTime = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short" });
const dateOnly = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });
const DAY_MS = 24 * 60 * 60 * 1000;

export default async function SitePage({ params }: { params: Promise<{ slug: string }> }) {
  const admin = await requireAdmin();
  const { slug } = await params;
  const deps = await getDeps();
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") notFound();
  const content = await deps.store.getContent(slug);
  const requests = await deps.store.listRequests({ slug });
  const orders = await deps.store.listOrders(slug);
  const visits = await deps.store.listVisits(slug, 50);
  const logins = await deps.store.listLoginEvents(slug, 50);
  const openRequests = requests.filter((r) => r.status === "open");
  const status = effectiveStatus(site);
  const daysLeft = Math.ceil((site.expiresAt.getTime() - Date.now()) / DAY_MS);
  const closing = status === "live" && daysLeft <= 3;
  const meter = status === "expired" ? 0 : Math.max(0, Math.min(1, daysLeft / PREVIEW_DAYS));
  const unpublished = Boolean(content) && JSON.stringify(content?.draft) !== JSON.stringify(content?.published);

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
        <SiteTabs slug={slug} current="overview" />

        <div className="grid-2">
          <div className="stack-lg">
            <section className="card" aria-labelledby="access-h">
              <header className="card-head">
                <h2 id="access-h">Client access</h2>
                <p className="mut">What the client needs to open the preview. Nothing is emailed; you pass these on yourself.</p>
              </header>
              <AccessPanel
                slug={slug}
                host={site.host}
                email={site.contactEmail}
                viewable={Boolean(site.passwordCipher)}
                setAt={site.passwordSetAt ? dateTime.format(site.passwordSetAt) : null}
              />
            </section>
            <section className="card" aria-labelledby="visits-h" data-attention={visits.some((v) => !v.internal && !v.seen)}>
              <header className="card-head">
                <h2 id="visits-h">Opens</h2>
                <p className="mut">When the client opened their preview and what they did. Times are Ljubljana time. Our own opens (signed in to this admin) are marked and not counted.</p>
              </header>
              <SiteVisits slug={slug} visits={visits} logins={logins} now={new Date()} />
            </section>
            {requests.length > 0 && (
              <section className="card" aria-labelledby="requests-h" data-attention={openRequests.length > 0}>
                <header className="card-head">
                  <h2 id="requests-h">Client requests{openRequests.length > 0 && <> <span className="chip req" data-k="delete">{openRequests.length} open</span></>}</h2>
                  <p className="mut">What the client sent from the &ldquo;next steps&rdquo; block at the bottom of their preview.</p>
                </header>
                <SiteRequests slug={slug} requests={requests} deleteBy={(r) => deleteByDate(r.createdAt)} />
              </section>
            )}

            <section className="card" aria-labelledby="content-h">
              <header className="card-head">
                <h2 id="content-h">Texts</h2>
                <p className="mut">The editable copy of the site, kept in sync from its code.</p>
              </header>
              {content ? (
                <dl className="facts two">
                  <div>
                    <dt>Published</dt>
                    <dd>{content.publishedAt ? dateTime.format(content.publishedAt) : "Not yet (the site shows its defaults)"}</dd>
                  </div>
                  <div>
                    <dt>Draft</dt>
                    <dd>
                      {unpublished ? <span className="warn-text">Has unpublished changes</span> : "Matches what is published"}
                      <br /><span className="mut">Last edited {dateTime.format(content.updatedAt)} by {content.updatedBy}</span>
                    </dd>
                  </div>
                </dl>
              ) : (
                <p className="mut">Not synced yet. Run <code>spletne sync-schema {slug}</code> for this site.</p>
              )}
              {content && <p style={{ marginTop: "1rem" }}><Link href={`/sites/${slug}/content`} className="btn secondary sm">Open the text editor</Link></p>}
            </section>
          </div>

          <aside className="stack-lg">
            <section className="card" aria-labelledby="life-h">
              <header className="card-head"><h2 id="life-h">Lifetime</h2></header>
              <p className="big">{status === "expired" ? "Expired" : daysLeft <= 0 ? "Expires today" : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`}</p>
              <div className="meter" role="img" aria-label={`${Math.round(meter * 100)}% of the ${PREVIEW_DAYS}-day preview left`}>
                <i data-warn={closing || status === "expired"} style={{ width: `${meter * 100}%` }} />
              </div>
              <p className={closing || status === "expired" ? "warn-text" : "mut"} style={{ marginTop: ".5rem", fontSize: ".9rem" }}>
                {status === "expired" ? "Login is refused until you extend it." : `Locks on ${dateTime.format(site.expiresAt)}`}
              </p>
              <div className="stack" style={{ marginTop: "1rem" }}>
                <form action={extend.bind(null, slug)} className="stack">
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="extend-days">{status === "expired" ? "Re-enable for (days from now)" : "Extend by (days)"}</label>
                    <input id="extend-days" name="days" type="number" inputMode="numeric" min={1} max={EXTEND_DAYS_MAX} step={1} defaultValue={PREVIEW_DAYS} required />
                  </div>
                  <SubmitButton className="secondary" pendingLabel="Saving…">{status === "expired" ? "Re-enable" : "Extend"}</SubmitButton>
                </form>
                <ConfirmButton
                  action={disable.bind(null, slug)}
                  label="Disable preview"
                  warning="The client is locked out right away. You can bring it back with Re-enable, which starts a fresh period."
                  confirmLabel="Disable"
                  pendingLabel="Disabling…"
                />
              </div>
            </section>

            <section className="card" aria-labelledby="order-h">
              <header className="card-head">
                <h2 id="order-h">Order</h2>
                <p className="mut">
                  Step 2 of the order (&ldquo;Potrditev naročila&rdquo;), filled in by the client in the preview right after sending their
                  content. Then send them the 59 EUR Stripe payment link.
                </p>
              </header>
              {orders.length > 0 ? (
                <ul className="reqs" style={{ marginTop: "1rem" }}>
                  {orders.map((o) => (
                    <li key={o.id}>
                      <div>
                        <strong>Confirmed {dateTime.format(o.acceptedAt)}</strong>
                        <p className="mut">
                          {o.companyName} · <a href={`mailto:${o.email}`}>{o.email}</a><br />
                          Reference {o.referenceAllowed ? "allowed" : <strong>not allowed</strong>} · second payment {o.finalPaymentEur} EUR · terms v{o.termsVersion}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mut" style={{ marginTop: ".75rem" }}>Not confirmed yet.</p>
              )}
            </section>

            <section className="card" aria-labelledby="det-h">
              <header className="card-head"><h2 id="det-h">Details</h2></header>
              <dl className="facts">
                <div><dt>Slug</dt><dd className="copyline"><code>{site.slug}</code><CopyButton value={site.slug} label="Copy slug" /></dd></div>
                <div><dt>Created</dt><dd>{dateOnly.format(site.createdAt)}</dd></div>
                {site.vercelProjectId && (
                  <div><dt>Vercel project</dt><dd className="copyline"><code>{site.vercelProjectId}</code><CopyButton value={site.vercelProjectId} label="Copy Vercel project id" /></dd></div>
                )}
              </dl>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
