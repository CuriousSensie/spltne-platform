import Link from "next/link";
import type { RequestKind } from "@/lib/types";

export interface RequestRow {
  id: string;
  slug: string;
  businessName: string;
  kind: RequestKind;
  message: string;
  when: string;
  notified: boolean;
}

export const KIND_LABEL: Record<RequestKind, string> = { delete: "Delete", reserve: "Design content" };

/** Open client requests across all sites (dashboard) with a short excerpt; the site page has the full message. */
export function RequestList({ rows }: { rows: RequestRow[] }) {
  return (
    <ul className="reqs">
      {rows.map((r) => (
        <li key={r.id}>
          <span className="chip req" data-k={r.kind}>{KIND_LABEL[r.kind]}</span>
          <div>
            <Link href={`/sites/${r.slug}`}><strong>{r.businessName}</strong></Link>
            <small className="mut"> · {r.when}{r.notified ? "" : " · email not sent"}</small>
            {r.message && <p className="mut">{r.message.length > 140 ? `${r.message.slice(0, 140)}…` : r.message}</p>}
          </div>
          <Link href={`/sites/${r.slug}`} className="btn secondary sm">Open</Link>
        </li>
      ))}
    </ul>
  );
}
