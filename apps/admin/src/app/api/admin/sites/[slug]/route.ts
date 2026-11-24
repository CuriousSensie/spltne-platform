import { z } from "zod";
import { hasBearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { markDeleted } from "@/lib/services";
import { deleteVercelProject } from "@/lib/vercel";

/** Used by tools teardown: deletes the Vercel project (if any), then marks the site deleted. */
export async function DELETE(
  request: Request,
  ctx: { params: Promise<{ slug: string }> },
): Promise<Response> {
  if (!hasBearer(request, process.env.ADMIN_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const { slug } = await ctx.params;
  try {
    const deps = await getDeps();
    const site = await deps.store.getSiteBySlug(slug);
    if (!site || site.status === "deleted") return json({ error: "Not found" }, 404);
    if (site.vercelProjectId) await deleteVercelProject(site.vercelProjectId);
    await markDeleted(deps, slug);
    return json({ ok: true });
  } catch (error) {
    return serverError("delete-site", error);
  }
}

const Patch = z.object({ vercelProjectId: z.string().min(1).max(100) });

/** Record the Vercel project id after provisioning, so the lifecycle cron can tear it down. */
export async function PATCH(
  request: Request,
  ctx: { params: Promise<{ slug: string }> },
): Promise<Response> {
  if (!hasBearer(request, process.env.ADMIN_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Patch);
  if (!body.ok) return body.response;
  const { slug } = await ctx.params;
  try {
    const ok = await (await getDeps()).store.updateSite(slug, { vercelProjectId: body.data.vercelProjectId });
    return ok ? json({ ok: true }) : json({ error: "Not found" }, 404);
  } catch (error) {
    return serverError("patch-site", error);
  }
}
