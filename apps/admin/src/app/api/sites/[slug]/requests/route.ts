import { ConfirmSchema, OrderFieldsSchema } from "@spletne/next-steps/client";
import { checkFiles, contentMatchesType, safeFileName } from "@spletne/next-steps/files";
import { z } from "zod";
import { bearer, json, parseBody, serverError } from "@/lib/http";
import type { MailAttachment } from "@/lib/mailer";
import { confirmOrder } from "@/lib/orders";
import { submitClientRequest, type SubmitOutcome } from "@/lib/requests";
import { getDeps } from "@/lib/runtime";
import { REQUEST_LIMIT, REQUEST_MAX } from "@/lib/services";

const Body = z.union([
  z.object({
    kind: z.enum(["delete", "reserve"]),
    message: z.string().max(REQUEST_MAX.message).optional(),
    name: z.string().max(REQUEST_MAX.name).optional(),
    phone: z.string().max(REQUEST_MAX.phone).optional(),
  }),
  // Order step 2: `termsAccepted` must be literally true. IP and browser come from the site's server action.
  ConfirmSchema.extend({ ip: z.string().max(64).default(""), userAgent: z.string().max(400).default("") }),
]);

type OrderInput = { name: string; email: string; phone: string; message: string; files: MailAttachment[] };

/** The order form as multipart: the same field and file rules as the browser and the site's action, plus a content sniff. */
async function parseOrder(request: Request): Promise<OrderInput | null> {
  let form: FormData;
  try {
    form = await request.formData();
  } catch (error) {
    console.warn("[admin] unreadable order form", error);
    return null;
  }
  const text = (key: string) => {
    const v = form.get(key);
    return typeof v === "string" ? v : "";
  };
  if (text("kind") !== "reserve") return null;
  const fields = OrderFieldsSchema.safeParse({ name: text("name"), email: text("email"), phone: text("phone"), message: text("message") });
  if (!fields.success) return null;
  const uploads = form.getAll("files").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (checkFiles(uploads)) return null;
  const files: MailAttachment[] = [];
  for (const f of uploads) {
    const content = new Uint8Array(await f.arrayBuffer());
    if (!contentMatchesType(content, f.type, f.name)) return null;
    files.push({ filename: safeFileName(f.name), content });
  }
  return { ...fields.data, files };
}

function respond(result: SubmitOutcome): Response {
  if (result.ok) return json({ ok: true, duplicate: result.duplicate }, result.duplicate ? 200 : 201);
  if (result.reason === "limited") return json({ error: "Too many requests" }, 429, { "Retry-After": String(REQUEST_LIMIT.windowMs / 1000) });
  if (result.reason === "mail_failed") return json({ error: "Could not deliver, send again" }, 502);
  return json({ error: "Not found" }, 404);
}

/** A client pressed Delete (JSON), sent order step 1 (multipart, with files) or confirmed step 2 (JSON) on their preview. Bearer = that site's token. */
export async function POST(
  request: Request,
  ctx: { params: Promise<{ slug: string }> },
): Promise<Response> {
  const token = bearer(request);
  if (!token) return json({ error: "Unauthorized" }, 401);
  const { slug } = await ctx.params;

  if ((request.headers.get("content-type") ?? "").startsWith("multipart/form-data")) {
    const order = await parseOrder(request);
    if (!order) return json({ error: "Invalid order form" }, 400);
    try {
      return respond(await submitClientRequest(await getDeps(), { token, slug, kind: "reserve", ...order }));
    } catch (error) {
      return serverError("request", error);
    }
  }

  const body = await parseBody(request, Body);
  if (!body.ok) return body.response;
  try {
    if (body.data.kind === "confirm") {
      const { kind: _kind, termsAccepted: _accepted, ...order } = body.data;
      const result = await confirmOrder(await getDeps(), { token, slug, ...order });
      if (result.ok) return json({ ok: true, duplicate: false }, 201);
      return respond(result);
    }
    return respond(await submitClientRequest(await getDeps(), { token, slug, ...body.data }));
  } catch (error) {
    return serverError("request", error);
  }
}
