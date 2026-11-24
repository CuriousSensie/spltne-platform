import { z } from "zod";
import { hasBearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { setSchema } from "@/lib/services";

const Body = z.object({
  schemaJson: z.record(z.string(), z.unknown()),
  defaults: z.unknown(),
});

/** Sync a site's content schema + defaults (run on every deploy). */
export async function PUT(
  request: Request,
  ctx: { params: Promise<{ slug: string }> },
): Promise<Response> {
  if (!hasBearer(request, process.env.ADMIN_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  const { slug } = await ctx.params;
  try {
    await setSchema(await getDeps(), slug, body.data.schemaJson, body.data.defaults);
    return json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("Unknown site")) {
      return json({ error: error.message }, 404);
    }
    return serverError("set-schema", error);
  }
}
