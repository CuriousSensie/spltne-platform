import { afterEach, describe, expect, it, vi } from "vitest";
import { accessEmail, emailConfigured, sendMail } from "./mailer";

afterEach(() => vi.unstubAllEnvs());

describe("sendMail (Resend)", () => {
  it("posts to Resend with bearer key and the right payload", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("MAIL_FROM", "Spletne <info@spletne.com>");
    const f = vi.fn(async () => Response.json({ id: "1" }));
    await sendMail({ to: "a@b.si", subject: "S", text: "T" }, f as unknown as typeof fetch);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer re_test");
    expect(JSON.parse(init.body as string)).toEqual({ from: "Spletne <info@spletne.com>", to: ["a@b.si"], subject: "S", text: "T" });
  });

  it("surfaces Resend's error message, and refuses when unconfigured", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("MAIL_FROM", "x@y.si");
    const bad = vi.fn(async () => Response.json({ message: "domain not verified" }, { status: 403 }));
    await expect(sendMail({ to: "a@b.si", subject: "S", text: "T" }, bad as unknown as typeof fetch)).rejects.toThrow(/domain not verified/);
    vi.stubEnv("RESEND_API_KEY", "");
    expect(emailConfigured()).toBe(false);
    await expect(sendMail({ to: "a@b.si", subject: "S", text: "T" })).rejects.toThrow(/not configured/);
  });

  it("includes link, password and code in the Slovenian email", () => {
    const m = accessEmail({ businessName: "Acme", host: "acme.spletne.com", password: "pw", code: "ABC234" });
    expect(m.text).toContain("https://acme.spletne.com");
    expect(m.text).toContain("pw");
    expect(m.text).toContain("ABC234");
  });
});
