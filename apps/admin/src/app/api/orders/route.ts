import { EMAIL_RE } from "@spletne/next-steps/client";
import { z } from "zod";
import { hasBearer, json, parseBody, serverError } from "@/lib/http";
import { confirmOrder } from "@/lib/orders";
import { getDeps } from "@/lib/runtime";

const Body = z.object({
  token: z.string().min(1).max(200),
  companyName: z.string().trim().min(2).max(160),
  email: z.string().trim().max(254).regex(EMAIL_RE),
  referenceAllowed: z.boolean(),
  /** The required box ("Storitev naročam za svojo registrirano dejavnost …"): must be ticked. */
  termsAccepted: z.literal(true),
  ip: z.string().max(64),
  userAgent: z.string().max(400),
});

/** Called by spletne.com when the client confirms the order, right before sending them to Stripe. */
export async function POST(request: Request): Promise<Response> {
  if (!hasBearer(request, process.env.MARKETING_API_KEY)) return json({ error: "Unauthorized" }, 401);
  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  const { termsAccepted: _accepted, ...input } = body.data;
  try {
    const result = await confirmOrder(await getDeps(), input);
    if (!result.ok) return json({ error: "Invalid or expired link" }, 404);
    return json({ ok: true, slug: result.order.slug, finalPaymentEur: result.order.finalPaymentEur }, 201);
  } catch (error) {
    return serverError("confirm-order", error);
  }
}
