import { PREVIEW_DAYS } from "./services";

/** Transactional email through Resend's HTTP API (no SDK needed). */
export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
}

export interface MailAttachment {
  filename: string;
  content: Uint8Array;
}

export async function sendMail(
  input: { to: string; subject: string; text: string; replyTo?: string; attachments?: MailAttachment[] },
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!key || !from) throw new Error("Email is not configured (RESEND_API_KEY, MAIL_FROM)");
  const res = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [input.to],
      subject: input.subject,
      text: input.text,
      ...(input.replyTo ? { reply_to: input.replyTo } : {}),
      ...(input.attachments?.length
        ? { attachments: input.attachments.map((a) => ({ filename: a.filename, content: Buffer.from(a.content).toString("base64") })) }
        : {}),
    }),
    signal: AbortSignal.timeout(input.attachments?.length ? 30_000 : 10_000),
  });
  if (!res.ok) {
    const detail = ((await res.json().catch(() => null)) as { message?: string } | null)?.message ?? `HTTP ${res.status}`;
    throw new Error(`Resend rejected the email: ${detail}`);
  }
}

export function accessEmail(input: { businessName: string; host: string; password: string }) {
  return {
    subject: `Vaš predogled spletne strani: ${input.businessName}`,
    text: [
      `Pozdravljeni,`,
      ``,
      `predogled spletne strani za ${input.businessName} je pripravljen.`,
      ``,
      `Povezava: https://${input.host}`,
      `Geslo: ${input.password}`,
      ``,
      `Predogled lahko odprete tudi na spletne.com: tam vnesite isto geslo, pa vas stran prijavi samodejno.`,
      ``,
      `Predogled je zaseben in je na voljo ${PREVIEW_DAYS} dni.`,
      ``,
      `Spletne.com`,
    ].join("\n"),
  };
}

/** Where client requests (delete / reserve) are mailed to. Unset means "dashboard only". */
export const notifyInbox = (): string | null => process.env.NOTIFY_EMAIL?.trim() || null;

export function requestEmail(input: {
  kind: "delete" | "reserve";
  businessName: string;
  host: string;
  adminUrl: string;
  contactEmail: string;
  name: string;
  phone: string;
  message: string;
  attachments?: string[];
  deleteByIso?: string;
}) {
  const isDelete = input.kind === "delete";
  const lines = [
    isDelete
      ? "The client asks us to DELETE their preview."
      : "Step 1 of 2: the client sent their content to FINISH THE DESIGN (wishes, logo, photos are attached).",
    "",
    `Business: ${input.businessName}`,
    `Preview:  https://${input.host}`,
    `Email:    ${input.contactEmail || "-"}`,
  ];
  if (!isDelete) {
    lines.push(
      `Name:     ${input.name || "-"}`,
      `Phone:    ${input.phone || "-"}`,
      `Files:    ${input.attachments?.length ? input.attachments.join(", ") : "none"}`,
      "",
      "Wishes / notes:",
      input.message || "-",
    );
  }
  lines.push("");
  if (isDelete && input.deleteByIso) lines.push(`Access is already revoked (password and code stopped working). Delete everything by hand by ${input.deleteByIso.slice(0, 16).replace("T", " ")} UTC (checklist in the admin).`);
  else lines.push("Next, the client confirms the order in the same dialog: that arrives as \"[2/2] Order confirmed\". No second email = they stopped after step 1.");
  lines.push(`Admin: ${input.adminUrl}`);
  return {
    // "1/2": the order's first step; "[2/2] Order confirmed" follows as its own email when the client confirms.
    subject: isDelete ? `Delete request: ${input.businessName}` : `[1/2] Design content: ${input.businessName}`,
    text: lines.join("\n"),
  };
}
