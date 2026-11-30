import { afterEach, describe, expect, it, vi } from "vitest";
import { accessEmail, emailConfigured, notifyInbox, requestEmail, sendMail } from "./mailer";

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
    const m = accessEmail({ businessName: "Acme", host: "acme.spletne.com", password: "pw" });
    expect(m.text).toContain("https://acme.spletne.com");
    expect(m.text).toContain("pw");
    expect(m.text).toContain("spletne.com");
    expect(m.text).not.toContain("kodo");
  });
});

describe("request notifications", () => {
  it("sends reply_to only when given", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("MAIL_FROM", "x@y.si");
    const f = vi.fn(async () => Response.json({ id: "1" }));
    await sendMail({ to: "us@spletne.com", subject: "S", text: "T", replyTo: "client@acme.si" }, f as unknown as typeof fetch);
    const [, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string)).toMatchObject({ reply_to: "client@acme.si" });
  });

  it("describes a delete request with the delete-by time, and design content with the files and the next step", () => {
    const base = { businessName: "Acme", host: "acme.spletne.com", adminUrl: "https://app.spletne.com/sites/acme", contactEmail: "o@acme.si", name: "Ana", phone: "", message: "Bolj modro" };
    const del = requestEmail({ ...base, kind: "delete", message: "", deleteByIso: "2026-11-27T10:00:00.000Z" });
    expect(del.subject).toBe("Delete request: Acme");
    expect(del.text).toContain("DELETE");
    expect(del.text).not.toContain("Reason");
    expect(del.text).toContain("2026-11-27 10:00");
    expect(del.text).toContain("already revoked");
    const res = requestEmail({ ...base, kind: "reserve", attachments: ["logo.png", "hero.jpg"] });
    expect(res.subject).toBe("[1/2] Design content: Acme");
    expect(res.text).toContain("Bolj modro");
    expect(res.text).toContain("logo.png, hero.jpg");
    expect(res.text).toContain("[2/2] Order confirmed");
    expect(res.text).toContain("https://app.spletne.com/sites/acme");
  });

  it("sends attachments base64-encoded", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("MAIL_FROM", "x@y.si");
    const f = vi.fn(async () => Response.json({ id: "1" }));
    await sendMail({ to: "us@spletne.com", subject: "S", text: "T", attachments: [{ filename: "a.txt", content: new TextEncoder().encode("hi") }] }, f as unknown as typeof fetch);
    const [, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(init.body as string).attachments).toEqual([{ filename: "a.txt", content: "aGk=" }]);
  });

  it("reads the inbox from NOTIFY_EMAIL", () => {
    vi.stubEnv("NOTIFY_EMAIL", " ");
    expect(notifyInbox()).toBeNull();
    vi.stubEnv("NOTIFY_EMAIL", "us@spletne.com");
    expect(notifyInbox()).toBe("us@spletne.com");
  });
});
