import { z } from "zod";
import { isStaffToken } from "@/lib/crypto";
import { bearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { recordVisit } from "@/lib/visits";

const Body = z.object({
  sid: z.string().min(8).max(64),
  ip: z.string().max(64),
  userAgent: z.string().max(400),
  country: z.string().max(8).optional(),
  city: z.string().max(80).optional(),
  staff: z.string().max(200).optional(),
});

/** A signed-in document view on a preview, reported by its proxy. Bearer = that site's token. */
export async function POST(request: Request, ctx: { params: Promise<{ slug: string }> }): Promise<Response> {
  const token = bearer(request);
  if (!token) return json({ error: "Unauthorized" }, 401);
  const { slug } = await ctx.params;
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    const secret = process.env.ADMIN_SESSION_SECRET;
    const staff = Boolean(secret) && isStaffToken(body.data.staff, secret as string);
    const ok = await recordVisit(await getDeps(), { token, slug, ...body.data, staff });
    return ok ? json({ ok: true }) : json({ error: "Not found" }, 404);
  } catch (error) {
    return serverError("visit", error);
  }
}
