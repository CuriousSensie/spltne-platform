import { hasBearer, json, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { markDeleted, sweepExpired } from "@/lib/services";
import { deleteVercelProject } from "@/lib/vercel";

/** Vercel Cron sends `Authorization: Bearer $CRON_SECRET`. */
export async function GET(request: Request): Promise<Response> {
  if (!hasBearer(request, process.env.CRON_SECRET)) return json({ error: "Unauthorized" }, 401);
  try {
    const deps = await getDeps();
    const { expired, toTeardown } = await sweepExpired(deps);
    const deleted: string[] = [];
    const failed: { slug: string; error: string }[] = [];
    for (const slug of toTeardown) {
      try {
        const site = await deps.store.getSiteBySlug(slug);
        if (site?.vercelProjectId) await deleteVercelProject(site.vercelProjectId);
        // Only mark deleted after teardown succeeded, so failures retry tomorrow.
        await markDeleted(deps, slug);
        deleted.push(slug);
      } catch (error) {
        console.error(`[cron] teardown failed for ${slug}`, error);
        failed.push({ slug, error: error instanceof Error ? error.message : "unknown" });
      }
    }
    return json({ expired, deleted, failed });
  } catch (error) {
    return serverError("lifecycle", error);
  }
}
