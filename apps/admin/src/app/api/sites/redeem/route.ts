import { z } from "zod";
import { bearer, json, parseBody, serverError } from "@/lib/http";
import { getDeps } from "@/lib/runtime";
import { redeemTicket } from "@/lib/services";

const Body = z.object({
  ticket: z.string().min(16).max(256),
  host: z.string().max(253),
  // The gate also sends the visitor's ip; tickets are unguessable, so it is accepted and not needed here.
  ip: z.string().max(64).optional(),
});

/** Called by a preview's gate when a visitor arrives from spletne.com with a login ticket. Bearer = that site's token. */
export async function POST(request: Request): Promise<Response> {
  const token = bearer(request);
  if (!token) return json({ ok: false, reason: "invalid" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    return json(await redeemTicket(await getDeps(), { token, host: body.data.host, ticket: body.data.ticket, ip: body.data.ip }));
  } catch (error) {
    return serverError("redeem", error);
  }
}
