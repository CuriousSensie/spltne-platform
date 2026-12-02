import { revalidateTag } from "next/cache";
import { verifyBearer } from "@spletne/guard";
import { env } from "@/lib/env";

/** Called by the control plane after a publish. The proxy lets it through; we verify the token again here. */
export async function POST(request: Request): Promise<Response> {
  if (!verifyBearer(request.headers, env.revalidateToken)) {
    return new Response("Unauthorized", { status: 401 });
  }
  revalidateTag(env.slug, { expire: 0 });
  return Response.json({ ok: true });
}
