import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | undefined;

export function smtpConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.MAIL_FROM);
}

export async function sendMail(input: { to: string; subject: string; text: string }): Promise<void> {
  if (!smtpConfigured()) throw new Error("SMTP is not configured (SMTP_HOST/USER/PASS, MAIL_FROM)");
  const port = Number(process.env.SMTP_PORT ?? 587);
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transporter.sendMail({ from: process.env.MAIL_FROM, ...input });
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
