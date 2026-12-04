"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CopyButton } from "./copy-button";
import { IconExternal, IconSearch } from "./icons";

export interface SiteRow {
  slug: string;
  businessName: string;
  host: string;
  email: string;
  status: "draft" | "live" | "expired" | "deleted";
  expires: string;
  daysLeft: number;
  /** Non-internal visits, and how many the admin has not looked at yet. */
  visits: number;
  unseenVisits: number;
  lastOpened: string | null;
  /** Open client requests, e.g. ["delete"]. */
  requests: ("delete" | "reserve")[];
}

const FILTERS = ["all", "live", "draft", "expired"] as const;
type Filter = (typeof FILTERS)[number];
const SORTS = [
  { id: "newest", label: "Newest first" },
  { id: "expiry", label: "Expiring soonest" },
  { id: "name", label: "Name A to Z" },
] as const;
type Sort = (typeof SORTS)[number]["id"];

const expiryText = (row: SiteRow): string => {
  if (row.status === "expired" || row.daysLeft < 0) return "Expired";
  if (row.daysLeft === 0) return "Today";
  return row.daysLeft === 1 ? "1 day left" : `${row.daysLeft} days left`;
};

export function SiteList({ rows }: { rows: SiteRow[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("newest");

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: rows.length, live: 0, draft: 0, expired: 0 };
    for (const r of rows) if (r.status in c) c[r.status as Filter]++;
    return c;
  }, [rows]);

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matching = rows.filter((r) => {
      if (filter !== "all" && r.status !== filter) return false;
      const hay = `${r.businessName} ${r.host} ${r.email}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    // `rows` arrive newest first; the other orders are explicit.
    if (sort === "expiry") return [...matching].sort((a, b) => a.daysLeft - b.daysLeft);
    if (sort === "name") return [...matching].sort((a, b) => a.businessName.localeCompare(b.businessName));
    return matching;
  }, [rows, query, filter, sort]);

  return (
    <div>
      <div className="toolbar">
        <div className="search">
          <IconSearch />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by business, address or email" aria-label="Search previews" />
        </div>
        <div className="seg" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f[0]?.toUpperCase()}{f.slice(1)}<small>{counts[f]}</small>
            </button>
          ))}
        </div>
        <label className="sort">
          <span className="sr">Sort previews</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
      </div>

      <table>
        <thead>
          <tr><th>Business</th><th className="hide-sm">Client email</th><th>Status</th><th>Opened</th><th>Expires</th><th className="actions-col"><span className="sr">Quick actions</span></th></tr>
        </thead>
        <tbody>
          {shown.map((r) => (
            <tr key={r.slug}>
              <td className="name"><Link href={`/sites/${r.slug}`}>{r.businessName}</Link><small>{r.host}</small></td>
              <td className="hide-sm">{r.email}</td>
              <td>
                <span className="chip" data-s={r.status}>{r.status}</span>
                {r.requests.map((k) => <span key={k} className="chip req" data-k={k}>{k === "delete" ? "Delete requested" : "Design content sent"}</span>)}
              </td>
              <td>
                {r.visits === 0 ? <span className="mut">Not yet</span> : <>{r.visits}×{r.unseenVisits > 0 && <> <span className="chip req" data-k="reserve">{r.unseenVisits} new</span></>}</>}
                {r.lastOpened && <small>{r.lastOpened}</small>}
              </td>
              <td>
                {expiryText(r)}
                <small>{r.expires}</small>
              </td>
              <td className="actions-col">
                <span className="row quick">
                  <a className="ghost icon" href={`https://${r.host}`} target="_blank" rel="noreferrer" aria-label={`Open ${r.businessName} preview`} title="Open preview"><IconExternal /></a>
                  <CopyButton value={`https://${r.host}`} label={`Copy ${r.businessName} link`} />
                </span>
              </td>
            </tr>
          ))}
          {shown.length === 0 && (
            <tr><td colSpan={6} className="empty">{rows.length === 0 ? "No previews yet. Create one with the CLI: spletne new-site." : "No previews match your search."}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
