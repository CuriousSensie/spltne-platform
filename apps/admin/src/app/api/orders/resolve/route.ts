import { z } from "zod";
import { hasBearer, json, parseBody, serverError } from "@/lib/http";
import { resolveOrderToken } from "@/lib/orders";
import { getDeps } from "@/lib/runtime";

const Body = z.object({ token: z.string().min(1).max(200) });

/** Called by spletne.com's order confirmation page: what to prefill for an order link. */
export async function POST(request: Request): Promise<Response> {
  if (!hasBearer(request, process.env.MARKETING_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    const order = await resolveOrderToken(await getDeps(), body.data.token);
    if (!order) return json({ error: "Invalid or expired link" }, 404);
    return json({ businessName: order.businessName, contactEmail: order.contactEmail, host: order.host, slug: order.slug });
  } catch (error) {
    return serverError("resolve-order", error);
  }
}
