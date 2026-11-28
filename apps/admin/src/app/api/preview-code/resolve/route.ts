import { z } from "zod";
import { hasBearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { resolvePreviewCode } from "@/lib/services";

const Body = z.object({ code: z.string().max(32), ip: z.string().max(64) });

/** Called by spletne.com's open-preview server action. */
export async function POST(request: Request): Promise<Response> {
  if (!hasBearer(request, process.env.MARKETING_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    const r = await resolvePreviewCode(await getDeps(), body.data);
    if (r.found) return json({ found: true, host: r.host, ...(r.ticket ? { ticket: r.ticket } : {}) });
    return json(
      { found: false, limited: r.limited ?? false },
      r.limited ? 429 : 404,
      r.retryAfterSec ? { "Retry-After": String(r.retryAfterSec) } : undefined,
    );
  } catch (error) {
    return serverError("resolve-code", error);
  }
}
