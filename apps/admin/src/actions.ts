"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminCookieName, requireAdmin, secureCookies, signAdminSession } from "@/lib/admin-session";
import { normalizePassword, verifyPasswordHash, dummyPasswordCheck } from "@/lib/crypto";
import { validateAgainstSchema } from "@/lib/content-validate";
import { notifySite } from "@/lib/revalidate";
import { getDeps, requireEnv } from "@/lib/runtime";
import {
  InvalidPasswordError, LOCKOUT, disableSite, extendSite, publish, rotatePassword, saveDraft,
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
  redirect("/");
}

export async function logout(): Promise<void> {
  await requireAdmin();
  (await cookies()).delete(adminCookieName());
  redirect("/login");
}

export async function extend(slug: string): Promise<void> {
  await requireAdmin();
  await extendSite(await getDeps(), slug);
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
    if (error instanceof InvalidPasswordError) return { ok: false, message: error.message };
    throw error;
  }
}

export async function saveContentDraft(slug: string, values: unknown): Promise<FormState> {
  const admin = await requireAdmin();
  const deps = await getDeps();
  const content = await deps.store.getContent(slug);
  if (!content) return { ok: false, message: "The content has not been synced from the site yet." };
  const checked = validateAgainstSchema(content.schemaJson, values);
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
  const checked = validateAgainstSchema(content.schemaJson, values);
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
