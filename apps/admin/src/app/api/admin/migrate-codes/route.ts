import { z } from "zod";
import { hasBearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { syncCodesFromPasswords } from "@/lib/services";

const Body = z.object({ apply: z.boolean().default(false) });

/** Used by `spletne sync-codes`: dry run unless `apply` is true. Returns slugs only, never passwords. */
export async function POST(request: Request): Promise<Response> {
  if (!hasBearer(request, process.env.ADMIN_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    return json(await syncCodesFromPasswords(await getDeps(), body.data));
  } catch (error) {
    return serverError("migrate-codes", error);
  }
}
