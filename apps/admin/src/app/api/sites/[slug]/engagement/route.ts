import { z } from "zod";
import { bearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { recordEngagement } from "@/lib/visits";

const Body = z.object({
  sid: z.string().min(8).max(64),
  activeSec: z.number().min(0).max(14_400),
  maxScroll: z.number().min(0).max(100),
  taps: z.object({
    phone: z.number().int().min(0).max(50),
    email: z.number().int().min(0).max(50),
    cta: z.number().int().min(0).max(50),
  }),
});

/** Time on page, scroll depth and taps from a preview's beacon. Bearer = that site's token. */
export async function POST(request: Request, ctx: { params: Promise<{ slug: string }> }): Promise<Response> {
  const token = bearer(request);
  if (!token) return json({ error: "Unauthorized" }, 401);
  const { slug } = await ctx.params;
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    const ok = await recordEngagement(await getDeps(), { token, slug, ...body.data });
    return ok ? json({ ok: true }) : json({ error: "Not found" }, 404);
  } catch (error) {
    return serverError("engagement", error);
  }
}
