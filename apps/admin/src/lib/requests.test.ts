import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMemoryStore } from "./memory-store";
import { submitClientRequest } from "./requests";
import { PREVIEW_DAYS, createSite, extendSite, redeemTicket, resolvePreviewCode, verifySitePassword, type Deps } from "./services";

let deps: Deps;
beforeEach(() => {
  deps = { store: createMemoryStore(), rootDomain: "spletne.com", codePepper: "p".repeat(32) };
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});
const mailEnv = () => {
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("MAIL_FROM", "Spletne <info@spletne.com>");
  vi.stubEnv("NOTIFY_EMAIL", "us@spletne.com");
};
const acme = () => createSite(deps, { slug: "acme", businessName: "Acme d.o.o.", contactEmail: "Owner@Acme.si" });

describe("submitClientRequest", () => {
  it("saves, mails the inbox with the client as reply-to, and records that it was notified", async () => {
    mailEnv();
    const site = await acme();
    const f = vi.fn(async () => Response.json({ id: "1" }));
    const out = await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "delete" }, f as unknown as typeof fetch);
    expect(out).toMatchObject({ ok: true, duplicate: false, emailed: true });
    const body = JSON.parse((f.mock.calls[0] as unknown as [string, RequestInit])[1].body as string) as Record<string, unknown>;
    expect(body).toMatchObject({ to: ["us@spletne.com"], reply_to: "owner@acme.si", subject: "Delete request: Acme d.o.o." });
    expect((await deps.store.listRequests({ slug: "acme" }))[0]).toMatchObject({ notified: true });
  });

  it("mails the order form's files and the typed email, and stores only the file names", async () => {
    mailEnv();
    const site = await acme();
    const f = vi.fn(async () => Response.json({ id: "1" }));
    const files = [{ filename: "logo.png", content: new Uint8Array([0x89, 0x50, 0x4e, 0x47]) }];
    const out = await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "reserve", name: "Ana", email: "Ana@Acme.si", message: "Več modre", files }, f as unknown as typeof fetch);
    expect(out).toMatchObject({ ok: true, duplicate: false, emailed: true });
    const body = JSON.parse((f.mock.calls[0] as unknown as [string, RequestInit])[1].body as string) as Record<string, unknown>;
    expect(body).toMatchObject({ reply_to: "ana@acme.si", attachments: [{ filename: "logo.png", content: "iVBORw==" }] });
    const [stored] = await deps.store.listRequests({ slug: "acme" });
    expect(stored).toMatchObject({ contactEmail: "ana@acme.si", attachments: ["logo.png"], status: "open" });
    expect(JSON.stringify(stored)).not.toContain("iVBOR");
  });

  it("when the email with files fails, closes the request and asks the client to send again", async () => {
    mailEnv();
    const site = await acme();
    const failing = vi.fn(async () => Response.json({ message: "nope" }, { status: 500 }));
    const files = [{ filename: "a.pdf", content: new Uint8Array([0x25, 0x50, 0x44, 0x46]) }];
    const input = { token: site.apiToken, slug: "acme", kind: "reserve" as const, name: "Ana", files };
    expect(await submitClientRequest(deps, input, failing as unknown as typeof fetch)).toEqual({ ok: false, reason: "mail_failed" });
    expect((await deps.store.listRequests({ slug: "acme" }))[0]).toMatchObject({ status: "handled" });
    const ok = vi.fn(async () => Response.json({ id: "1" }));
    expect(await submitClientRequest(deps, input, ok as unknown as typeof fetch)).toMatchObject({ ok: true, duplicate: false, emailed: true });
  });

  it("a delete request ends access at once: password, preview code and status all refuse, and a repeat click is safe", async () => {
    const site = await acme();
    const login = () => verifySitePassword(deps, { token: site.apiToken, host: site.site.host, password: site.password, ip: "1.1.1.1" });
    expect(await login()).toMatchObject({ ok: true });
    const out = await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "delete" });
    expect(out).toMatchObject({ ok: true, duplicate: false });
    expect(await login()).toEqual({ ok: false, reason: "expired" });
    expect(await resolvePreviewCode(deps, { code: site.password, ip: "1.1.1.1" })).toEqual({ found: false });
    expect((await deps.store.getSiteBySlug("acme"))?.status).toBe("expired");
    expect(await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "delete" })).toEqual({ ok: true, duplicate: true });
    expect(await redeemTicket(deps, { token: site.apiToken, host: site.site.host, ticket: "x" })).toEqual({ ok: false, reason: "expired" });
  });

  it("re-enabling after a client's delete restores the code, starts a fresh period and closes the delete request", async () => {
    const site = await acme();
    await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "delete" });
    expect(await resolvePreviewCode(deps, { code: site.password, ip: "1.1.1.1" })).toEqual({ found: false });
    const out = await extendSite(deps, "acme");
    expect(out.getTime() - Date.now()).toBeGreaterThan((PREVIEW_DAYS - 0.01) * 24 * 60 * 60 * 1000);
    expect(await resolvePreviewCode(deps, { code: site.password, ip: "1.1.1.1" })).toMatchObject({ found: true, host: site.site.host });
    expect(await verifySitePassword(deps, { token: site.apiToken, host: site.site.host, password: site.password, ip: "1.1.1.1" })).toMatchObject({ ok: true });
    expect(await deps.store.listRequests({ slug: "acme", status: "open" })).toEqual([]);
  });

  it("a reservation does not touch access", async () => {
    const site = await acme();
    await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "reserve" });
    expect((await deps.store.getSiteBySlug("acme"))?.status).toBe("live");
  });

  it("keeps the request when the email fails, flagged as not notified", async () => {
    mailEnv();
    const site = await acme();
    const bad = vi.fn(async () => Response.json({ message: "domain not verified" }, { status: 403 }));
    const out = await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "reserve" }, bad as unknown as typeof fetch);
    expect(out).toMatchObject({ ok: true, emailed: false });
    expect((await deps.store.listRequests({ slug: "acme" }))[0]).toMatchObject({ kind: "reserve", notified: false });
  });

  it("works without mail config (dashboard only) and does not mail duplicates", async () => {
    const site = await acme();
    const f = vi.fn(async () => Response.json({ id: "1" }));
    expect(await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "reserve" }, f as unknown as typeof fetch)).toMatchObject({ ok: true, emailed: false });
    mailEnv();
    expect(await submitClientRequest(deps, { token: site.apiToken, slug: "acme", kind: "reserve" }, f as unknown as typeof fetch)).toEqual({ ok: true, duplicate: true });
    expect(f).not.toHaveBeenCalled();
  });
});
