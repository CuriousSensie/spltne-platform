import { z } from "zod";
import { bearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { verifySitePassword } from "@/lib/services";

const Body = z.object({
  password: z.string().min(1).max(256),
  ip: z.string().max(64),
  host: z.string().max(253),
});

/** Called by a preview site's gate. Authenticated by that site's bearer token. */
export async function POST(request: Request): Promise<Response> {
  const token = bearer(request);
  if (!token) return json({ ok: false, reason: "invalid" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    const result = await verifySitePassword(await getDeps(), { token, ...body.data });
    return json(result);
  } catch (error) {
    return serverError("verify", error);
  }
}
