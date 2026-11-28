import { bearer, json, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { getPreviewStatus } from "@/lib/services";

/** What a site's "next steps" block needs: days left and which requests are already open. Bearer = that site's token. */
export async function GET(
  request: Request,
  ctx: { params: Promise<{ slug: string }> },
): Promise<Response> {
  const token = bearer(request);
  if (!token) return json({ error: "Unauthorized" }, 401);
  const { slug } = await ctx.params;
  try {
    const result = await getPreviewStatus(await getDeps(), { token, slug });
    // 404 for "wrong token" and "unknown site" alike.
    return result ? json(result) : json({ error: "Not found" }, 404);
  } catch (error) {
    return serverError("status", error);
  }
}
