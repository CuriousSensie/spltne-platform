import { z } from "zod";

export interface NextStepsOptions {
  /** e.g. https://app.spletne.com */
  baseUrl: string;
  slug: string;
  /** The site's own bearer token. Server only: it must never reach the browser. */
  token: string;
  fetchImpl?: typeof fetch;
}

export interface PreviewStatus {
  host: string;
  status: "draft" | "live" | "expired" | "deleted";
  /** ISO date when the preview locks. */
  expiresAt: string;
  openRequests: ("delete" | "reserve")[];
  /** Length of a preview in days (absent on an older control plane). */
  previewDays?: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Whole days left, rounded up; 0 on the last day. */
export function daysLeft(expiresAtIso: string, now: Date = new Date()): number {
  const ms = new Date(expiresAtIso).getTime() - now.getTime();
  return Number.isNaN(ms) ? 0 : Math.max(0, Math.ceil(ms / DAY_MS));
}

const base = (o: NextStepsOptions) => `${o.baseUrl.replace(/\/$/, "")}/api/sites/${encodeURIComponent(o.slug)}`;
const auth = (o: NextStepsOptions) => ({ Authorization: `Bearer ${o.token}`, Accept: "application/json" });

/** Current state of this preview, or null when the control plane cannot be reached (the block then still renders). */
export async function fetchPreviewStatus(o: NextStepsOptions): Promise<PreviewStatus | null> {
  try {
    const res = await (o.fetchImpl ?? fetch)(`${base(o)}/status`, {
      headers: auth(o),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as PreviewStatus;
  } catch (error) {
    console.error("[next-steps] could not read the preview status", error);
    return null;
  }
}

/** What the browser may send. Server actions are public endpoints, so this is validated again on the server. */
export const SubmitSchema = z.object({
  kind: z.enum(["delete", "reserve"]),
  message: z.string().max(1000).optional(),
  name: z.string().max(120).optional(),
  phone: z.string().max(40).optional(),
});
export type SubmitInput = z.input<typeof SubmitSchema>;

export type SubmitResult =
  | { ok: true; duplicate: boolean }
  | { ok: false; reason: "invalid" | "limited" | "failed" };

/** Sends a Delete / Reserve request to the control plane. Never throws; the dialog shows `reason`. */
export async function postRequest(o: NextStepsOptions, input: unknown): Promise<SubmitResult> {
  const parsed = SubmitSchema.safeParse(input);
  if (!parsed.success) return { ok: false, reason: "invalid" };
  try {
    const res = await (o.fetchImpl ?? fetch)(`${base(o)}/requests`, {
      method: "POST",
      headers: { ...auth(o), "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (res.status === 429) return { ok: false, reason: "limited" };
    if (!res.ok) {
      console.error("[next-steps] control plane refused the request", res.status);
      return { ok: false, reason: "failed" };
    }
    const body = (await res.json().catch(() => null)) as { duplicate?: boolean } | null;
    return { ok: true, duplicate: Boolean(body?.duplicate) };
  } catch (error) {
    console.error("[next-steps] could not send the request", error);
    return { ok: false, reason: "failed" };
  }
}

/** The order form on our website, with this preview filled in. After sending, the client is taken to the first payment. */
export function orderFormUrl(studioSite: string, host: string | null): string {
  const url = new URL(studioSite);
  if (host) url.searchParams.set("site", host);
  url.searchParams.set("ref", "preview");
  url.searchParams.set("intent", "order");
  url.hash = "start";
  return url.toString();
}
