import { z } from "zod";
import { safeEqual } from "./crypto";

export function bearer(request: Request): string | null {
  const h = request.headers.get("authorization");
  return h?.startsWith("Bearer ") ? h.slice(7).trim() || null : null;
}

/** Constant-time check of a bearer token against a configured secret. */
export function hasBearer(request: Request, expected: string | undefined): boolean {
  const got = bearer(request);
  return Boolean(expected && got && safeEqual(got, expected));
}

export const json = (body: unknown, status = 200, headers?: Record<string, string>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function parseBody<S extends z.ZodType>(
  request: Request,
  schema: S,
): Promise<{ ok: true; data: z.infer<S> } | { ok: false; response: Response }> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return { ok: false, response: json({ error: "Invalid JSON" }, 400) };
  }
  const parsed = schema.safeParse(raw);
  return parsed.success
    ? { ok: true, data: parsed.data }
    : { ok: false, response: json({ error: "Invalid request", detail: z.prettifyError(parsed.error) }, 400) };
}

/** Server-side failures are logged, and callers get a generic 500. */
export function serverError(context: string, error: unknown): Response {
  console.error(`[admin] ${context}`, error);
  return json({ error: "Internal error" }, 500);
}
