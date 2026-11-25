"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IconSearch } from "./icons";

export interface SiteRow {
  slug: string;
  businessName: string;
  host: string;
  email: string;
  status: "draft" | "live" | "expired" | "deleted";
  expires: string;
  daysLeft: number;
}

const FILTERS = ["all", "live", "draft", "expired"] as const;
type Filter = (typeof FILTERS)[number];

const expiryText = (row: SiteRow): string => {
  if (row.status === "expired" || row.daysLeft < 0) return "Expired";
  if (row.daysLeft === 0) return "Today";
  return row.daysLeft === 1 ? "1 day left" : `${row.daysLeft} days left`;
};

export function SiteList({ rows }: { rows: SiteRow[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: rows.length, live: 0, draft: 0, expired: 0 };
    for (const r of rows) if (r.status in c) c[r.status as Filter]++;
    return c;
  }, [rows]);

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return rows.filter((r) => {
      if (filter !== "all" && r.status !== filter) return false;
      const hay = `${r.businessName} ${r.host} ${r.email}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [rows, query, filter]);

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
      </div>

      <table>
        <thead>
          <tr><th>Business</th><th className="hide-sm">Client email</th><th>Status</th><th>Expires</th></tr>
        </thead>
        <tbody>
          {shown.map((r) => (
            <tr key={r.slug}>
              <td className="name"><Link href={`/sites/${r.slug}`}>{r.businessName}</Link><small>{r.host}</small></td>
              <td className="hide-sm">{r.email}</td>
              <td><span className="chip" data-s={r.status}>{r.status}</span></td>
              <td>
                {expiryText(r)}
                <small>{r.expires}</small>
              </td>
            </tr>
          ))}
          {shown.length === 0 && (
            <tr><td colSpan={4} className="empty">{rows.length === 0 ? "No previews yet. Create one with the CLI: spletne new-site." : "No previews match your search."}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
