import { z } from "zod";
import { hasBearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { revalidateToken } from "@/lib/revalidate";
import { createSite } from "@/lib/services";
import { requireEnv } from "@/lib/runtime";
import { DuplicateError } from "@/lib/types";

const Body = z.object({
  slug: z.string().max(40),
  businessName: z.string().min(1).max(120),
  contactEmail: z.email().max(200),
  vercelProjectId: z.string().max(100).optional(),
});

/** Used by tools/new-site. Returns the plaintext secrets exactly once. */
export async function POST(request: Request): Promise<Response> {
  if (!hasBearer(request, process.env.ADMIN_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    const deps = await getDeps();
    const created = await createSite(deps, body.data);
    if (body.data.vercelProjectId) {
      await deps.store.updateSite(created.site.slug, { vercelProjectId: body.data.vercelProjectId });
    }
    return json(
      {
        slug: created.site.slug,
        host: created.site.host,
        expiresAt: created.site.expiresAt,
        password: created.password,
        code: created.code,
        apiToken: created.apiToken,
        revalidateToken: revalidateToken(requireEnv("REVALIDATE_MASTER"), created.site.slug),
      },
      201,
    );
  } catch (error) {
    if (error instanceof DuplicateError) return json({ error: `Already exists: ${error.field}` }, 409);
    if (error instanceof Error && /reserved|Slug must/.test(error.message)) {
      return json({ error: error.message }, 400);
    }
    return serverError("create-site", error);
  }
}
