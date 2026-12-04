"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminCookieName, requireAdmin, secureCookies, signAdminSession } from "@/lib/admin-session";
import { STAFF_COOKIE, dummyPasswordCheck, makeStaffToken, normalizePassword, verifyPasswordHash } from "@/lib/crypto";
import { conformToSchema, type JsonSchema } from "@/lib/content-model";
import { validateAgainstSchema } from "@/lib/content-validate";
import { notifySite } from "@/lib/revalidate";
import { getDeps, requireEnv } from "@/lib/runtime";
import {
  InvalidPasswordError, LOCKOUT, PasswordInUseError, disableSite, extendSite, parseExtendDays, markRequestHandled, publish, readClientPassword, rotatePassword, saveDraft,
} from "@/lib/services";

export type FormState = { ok: boolean; message?: string; email?: string };
export type AccessState = FormState & { password?: string; host?: string; recordedEmail?: string };

async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const deps = await getDeps();
  const key = `admin|${await clientIp()}`;
  const now = new Date();
  const { count, last } = await deps.store.countFailures(key, new Date(now.getTime() - LOCKOUT.windowMs));
  if (count >= LOCKOUT.maxFailures && last) {
    return { ok: false, message: "Too many attempts. Try again in a few minutes.", email };
  }
  const admin = email ? await deps.store.getAdminByEmail(email) : null;
  const good = admin
    ? await verifyPasswordHash(normalizePassword(password), admin.passwordHash)
    : (await dummyPasswordCheck(password), false);
  if (!admin || !good) {
    console.warn("[admin] login failed", { knownEmail: Boolean(admin), ip: key });
    await deps.store.recordFailure(key, now);
    return { ok: false, message: "Wrong email or password.", email };
  }
  await deps.store.clearFailures(key);
  const { token, expires } = await signAdminSession(admin.email);
  (await cookies()).set(adminCookieName(), token, {
    httpOnly: true,
    secure: secureCookies(),
    sameSite: "strict",
    path: "/",
    expires,
  });
  // Marks this browser as ours, so opening a preview from here does not count as a customer visit.
  const staff = makeStaffToken(requireEnv("ADMIN_SESSION_SECRET"));
  (await cookies()).set(STAFF_COOKIE, staff.value, {
    httpOnly: true,
    secure: secureCookies(),
    sameSite: "lax",
    path: "/",
    expires: staff.expires,
    ...(secureCookies() ? { domain: `.${deps.rootDomain}` } : {}),
  });
  redirect("/");
}

export async function logout(): Promise<void> {
  await requireAdmin();
  (await cookies()).delete(adminCookieName());
  redirect("/login");
}

/** Adds the typed number of days (a preview that had ended starts fresh from now). */
export async function extend(slug: string, formData: FormData): Promise<void> {
  await requireAdmin();
  await extendSite(await getDeps(), slug, parseExtendDays(formData.get("days")));
  revalidatePath(`/sites/${slug}`);
}

export async function disable(slug: string): Promise<void> {
  await requireAdmin();
  await disableSite(await getDeps(), slug);
  revalidatePath(`/sites/${slug}`);
}

/**
 * Set the site's client password and show it once, together with the recorded client email.
 * The admin can type one in (`password` field) or leave it empty for a random 6-character one.
 * Nothing is sent: the partner passes the details on. The old password stops working immediately;
 * the spletne.com preview code is left untouched.
 */
export async function generateAccess(slug: string, _prev: AccessState, formData: FormData): Promise<AccessState> {
  await requireAdmin();
  const deps = await getDeps();
  const site = await deps.store.getSiteBySlug(slug);
  if (!site || site.status === "deleted") return { ok: false, message: "Site not found." };
  const chosen = formData.get("password");
  try {
    const password = await rotatePassword(deps, slug, typeof chosen === "string" ? chosen : undefined);
    revalidatePath(`/sites/${slug}`);
    return { ok: true, password, host: site.host, recordedEmail: site.contactEmail };
  } catch (error) {
    if (error instanceof InvalidPasswordError || error instanceof PasswordInUseError) return { ok: false, message: error.message };
    throw error;
  }
}

/** Admin: a client request (delete / reserve) has been dealt with. */
export async function markRequestDone(slug: string, requestId: string): Promise<void> {
  const admin = await requireAdmin();
  const request = await (await getDeps()).store.getRequest(requestId);
  // The slug in the URL must match, so a stale or forged id cannot touch another site's request.
  if (!request || request.slug !== slug) throw new Error("Request not found");
  await markRequestHandled(await getDeps(), requestId, admin);
  revalidatePath(`/sites/${slug}`);
  revalidatePath("/");
}

/** Admin: the visits of a site have been looked at (clears the NEW badges). */
export async function markVisitsSeenAction(slug: string): Promise<void> {
  await requireAdmin();
  await (await getDeps()).store.markVisitsSeen(slug);
  revalidatePath(`/sites/${slug}`);
  revalidatePath("/");
}

/** Admin: a visit was us (or was not): internal visits are hidden from the counts. */
export async function setVisitInternalAction(slug: string, visitId: string, internal: boolean): Promise<void> {
  await requireAdmin();
  const { store } = await getDeps();
  const visit = (await store.listVisits(slug, 200)).find((v) => v.id === visitId);
  // The slug in the URL must match, so a stale or forged id cannot touch another site's visit.
  if (!visit) throw new Error("Visit not found");
  await store.updateVisit(visitId, { set: { internal, seen: true } });
  revalidatePath(`/sites/${slug}`);
  revalidatePath("/");
}

export type RevealState = { ok: boolean; password?: string; message?: string };

/**
 * Show the current client password to a signed-in admin. Called on demand (not rendered into the page),
 * and logged without the value, so the page HTML and its cache never contain the password.
 */
export async function revealPassword(slug: string): Promise<RevealState> {
  const admin = await requireAdmin();
  const password = await readClientPassword(await getDeps(), slug);
  if (!password) {
    return { ok: false, message: "This password cannot be shown (it was set before viewing was possible). Set a new one to see it here." };
  }
  console.info("[admin] client password revealed", { slug, by: admin });
  return { ok: true, password };
}

export async function saveContentDraft(slug: string, values: unknown): Promise<FormState> {
  const admin = await requireAdmin();
  const deps = await getDeps();
  const content = await deps.store.getContent(slug);
  if (!content) return { ok: false, message: "The content has not been synced from the site yet." };
  const checked = validateAgainstSchema(content.schemaJson, conformToSchema(content.schemaJson as JsonSchema, values, content.defaults));
  if (!checked.ok) return { ok: false, message: checked.error };
  await saveDraft(deps, slug, checked.values, admin);
  return { ok: true, message: "Draft saved." };
}

export async function publishContent(slug: string, values: unknown): Promise<FormState> {
  const admin = await requireAdmin();
  const deps = await getDeps();
  const site = await deps.store.getSiteBySlug(slug);
  const content = await deps.store.getContent(slug);
  if (!site || !content) return { ok: false, message: "Site or content not found." };
  const checked = validateAgainstSchema(content.schemaJson, conformToSchema(content.schemaJson as JsonSchema, values, content.defaults));
  if (!checked.ok) return { ok: false, message: checked.error };
  await saveDraft(deps, slug, checked.values, admin);
  await publish(deps, slug, admin);
  const notified = await notifySite(site.host, slug, {
    master: requireEnv("REVALIDATE_MASTER"),
    scheme: process.env.PREVIEW_SCHEME,
  });
  return {
    ok: true,
    message: notified.ok
      ? "Published. The live site is updated."
      : `Published. The live site will refresh within a few minutes (instant refresh failed: ${notified.error}).`,
  };
}
