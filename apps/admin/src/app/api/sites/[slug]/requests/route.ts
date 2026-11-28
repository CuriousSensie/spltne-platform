import { z } from "zod";
import { bearer, json, parseBody, serverError } from "@/lib/http";
import { submitClientRequest } from "@/lib/requests";
import { getDeps } from "@/lib/runtime";
import { REQUEST_LIMIT, REQUEST_MAX } from "@/lib/services";

const Body = z.object({
  kind: z.enum(["delete", "reserve"]),
  message: z.string().max(REQUEST_MAX.message).optional(),
  name: z.string().max(REQUEST_MAX.name).optional(),
  phone: z.string().max(REQUEST_MAX.phone).optional(),
});

/** A client pressed Delete or Reserve on their preview. Bearer = that site's token. */
export async function POST(
  request: Request,
  ctx: { params: Promise<{ slug: string }> },
): Promise<Response> {
  const token = bearer(request);
  if (!token) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  const { slug } = await ctx.params;
  try {
    const result = await submitClientRequest(await getDeps(), { token, slug, ...body.data });
    if (!result.ok) {
      return result.reason === "limited"
        ? json({ error: "Too many requests" }, 429, { "Retry-After": String(REQUEST_LIMIT.windowMs / 1000) })
        : json({ error: "Not found" }, 404);
    }
    return json({ ok: true, duplicate: result.duplicate }, result.duplicate ? 200 : 201);
  } catch (error) {
    return serverError("request", error);
  }
}
