/** Transactional email through Resend's HTTP API (no SDK needed). */
export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
}

export async function sendMail(
  input: { to: string; subject: string; text: string },
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!key || !from) throw new Error("Email is not configured (RESEND_API_KEY, MAIL_FROM)");
  const res = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [input.to], subject: input.subject, text: input.text }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const detail = ((await res.json().catch(() => null)) as { message?: string } | null)?.message ?? `HTTP ${res.status}`;
    throw new Error(`Resend rejected the email: ${detail}`);
  }
}

export function accessEmail(input: { businessName: string; host: string; password: string; code: string }) {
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
      `Povezavo lahko odprete tudi na spletne.com z dostopno kodo: ${input.code}`,
      ``,
      `Predogled je zaseben in je na voljo 14 dni.`,
      ``,
      `Spletne.com`,
    ].join("\n"),
  };
}
