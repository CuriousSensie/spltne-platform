import { z } from "zod";
import { checkFiles, safeFileName } from "./files";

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
  /** The email we have for the client: prefills the order form. Absent from older control planes. */
  contactEmail?: string;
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

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const ORDER_MAX = { name: 120, email: 254, phone: 40, message: 1000 } as const;

/** What the browser may send as JSON (Delete). Server actions are public endpoints, so this is validated again on the server. */
export const SubmitSchema = z.object({
  kind: z.enum(["delete", "reserve"]),
  message: z.string().max(ORDER_MAX.message).optional(),
  name: z.string().max(ORDER_MAX.name).optional(),
  phone: z.string().max(ORDER_MAX.phone).optional(),
});
export type SubmitInput = z.input<typeof SubmitSchema>;

/** The order form ("Oblikovanje strani") as the browser sends it: fields plus attachments. */
export const OrderFieldsSchema = z.object({
  name: z.string().trim().min(1).max(ORDER_MAX.name),
  email: z.string().trim().max(ORDER_MAX.email).regex(EMAIL_RE),
  phone: z.string().trim().max(ORDER_MAX.phone),
  message: z.string().trim().max(ORDER_MAX.message),
});

/** Delete sends an object; the order form sends FormData (it carries files). */
export type SubmitPayload = SubmitInput | FormData;

export type SubmitResult =
  | { ok: true; duplicate: boolean }
  | { ok: false; reason: "invalid" | "limited" | "failed" };

/**
 * Validates the order form and rebuilds it with only the known fields and safe file names, ready to forward.
 * Null when anything is off (the browser checked the same rules, so this only trips on a forged request).
 */
export function buildOrderForm(form: FormData): FormData | null {
  const text = (key: string) => {
    const v = form.get(key);
    return typeof v === "string" ? v : "";
  };
  const fields = OrderFieldsSchema.safeParse({ name: text("name"), email: text("email"), phone: text("phone"), message: text("message") });
  if (!fields.success) return null;
  const files = form.getAll("files").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (checkFiles(files)) return null;

  const out = new FormData();
  out.set("kind", "reserve");
  for (const [key, value] of Object.entries(fields.data)) out.set(key, value);
  for (const f of files) out.append("files", f, safeFileName(f.name));
  return out;
}

/** Sends a Delete (JSON) or order (multipart, with files) request to the control plane. Never throws; the dialog shows `reason`. */
export async function postRequest(o: NextStepsOptions, input: unknown): Promise<SubmitResult> {
  let payload: string | FormData;
  const headers: Record<string, string> = auth(o);
  if (input instanceof FormData) {
    const form = buildOrderForm(input);
    if (!form) return { ok: false, reason: "invalid" };
    payload = form; // fetch sets the multipart Content-Type with its boundary
  } else {
    const parsed = SubmitSchema.safeParse(input);
    if (!parsed.success) return { ok: false, reason: "invalid" };
    payload = JSON.stringify(parsed.data);
    headers["Content-Type"] = "application/json";
  }
  try {
    const res = await (o.fetchImpl ?? fetch)(`${base(o)}/requests`, {
      method: "POST",
      headers,
      body: payload,
      cache: "no-store",
      // Attachments can take a moment to mail on the other side.
      signal: AbortSignal.timeout(payload instanceof FormData ? 30_000 : 10_000),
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

/** Where the client sends changes, pictures and logo: the form on our website, with this preview filled in. */
export function changesFormUrl(studioSite: string, host: string | null): string {
  const url = new URL(studioSite);
  if (host) url.searchParams.set("site", host);
  url.searchParams.set("ref", "preview");
  url.hash = "start";
  return url.toString();
}
