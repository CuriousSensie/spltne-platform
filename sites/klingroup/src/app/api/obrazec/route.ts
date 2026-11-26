import { NextResponse } from "next/server";
import { getContent } from "@/lib/content";
import { formDelivery } from "@/lib/delivery";
import {
  applyBody,
  ogledBody,
  validateApply,
  validateOgledStep1,
  validateOgledStep2,
  type ApplyValues,
  type OgledValues,
} from "@/lib/form";

/**
 * Dormant in the preview: returns 404 unless SITE_FORM_DELIVERY=live. When live it validates,
 * rate-limits, e-mails the confirmed recipient (content `contact.email`) through Resend and sends an auto-reply.
 */
export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_CV_BYTES = 5 * 1024 * 1024;
const hits = new Map<string, number[]>(); // in-memory: per server instance, good enough as a first line of defence

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const str = (d: FormData, k: string, max = 2000): string => {
  const v = d.get(k);
  return typeof v === "string" ? v.slice(0, max) : "";
};

async function resend(payload: Record<string, unknown>): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
}

export async function POST(req: Request): Promise<Response> {
  if (formDelivery() !== "live") return new NextResponse(null, { status: 404 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false }, { status: 429 });

  let data: FormData;
  try {
    data = await req.formData();
  } catch (error) {
    console.error("[obrazec] unreadable body", error);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (str(data, "website")) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const t = await getContent();
  const kind = str(data, "kind");
  const from = process.env.FORM_FROM;
  if (!from) {
    console.error("[obrazec] FORM_FROM is not set");
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const base = {
    name: str(data, "name", 120),
    email: str(data, "email", 160),
    phone: str(data, "phone", 40),
    message: str(data, "message", 2000),
    consent: data.get("consent") === "on" || data.get("consent") === "true",
  };

  let subject: string;
  let text: string;
  const attachments: { filename: string; content: string }[] = [];

  if (kind === "prijava") {
    const v: ApplyValues = { ...base, place: str(data, "place", 120) };
    const errors = validateApply(v, t.form);
    if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });
    subject = t.apply.mailSubject;
    text = applyBody(v, t.apply, t.form);
    const cv = data.get("cv");
    if (cv instanceof File && cv.size > 0) {
      if (cv.size > MAX_CV_BYTES || cv.type !== "application/pdf") return NextResponse.json({ ok: false }, { status: 422 });
      attachments.push({ filename: "cv.pdf", content: Buffer.from(await cv.arrayBuffer()).toString("base64") });
    }
  } else {
    const v: OgledValues = {
      ...base,
      spaceType: str(data, "spaceType", 80),
      service: str(data, "service", 120),
      place: str(data, "place", 120),
      area: str(data, "area", 20),
      frequency: str(data, "frequency", 40),
      company: str(data, "company", 160),
    };
    const errors = { ...validateOgledStep1(v, t.form), ...validateOgledStep2(v, t.form) };
    if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });
    subject = t.form.mailSubject;
    text = ogledBody(v, t.form);
  }

  try {
    await resend({ from, to: [t.contact.email], reply_to: base.email, subject, text, ...(attachments.length ? { attachments } : {}) });
    await resend({ from, to: [base.email], subject: t.form.ackSubject, text: t.form.ackBody });
  } catch (error) {
    console.error("[obrazec] delivery failed", error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
