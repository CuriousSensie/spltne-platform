import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  hkdfSync,
  randomBytes,
  randomInt,
  scrypt as scryptCb,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCb) as (
  password: string,
  salt: Buffer,
  keylen: number,
  options: { N: number; r: number; p: number },
) => Promise<Buffer>;

const N = 16384;
const R = 8;
const P = 1;
const KEYLEN = 32;

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, KEYLEN, { N, r: R, p: P });
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64")}$${hash.toString("base64")}`;
}

export async function verifyPasswordHash(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, n, r, p, salt, hash] = parts as [string, string, string, string, string, string];
  const expected = Buffer.from(hash, "base64");
  const actual = await scrypt(password, Buffer.from(salt, "base64"), expected.length, {
    N: Number(n),
    r: Number(r),
    p: Number(p),
  });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

/** Burn the same CPU as a real check when the site doesn't exist. */
let dummyHash: Promise<string> | undefined;
export async function dummyPasswordCheck(password: string): Promise<void> {
  dummyHash ??= hashPassword("dummy-password-for-timing");
  await verifyPasswordHash(password, await dummyHash);
}

const PASSWORD_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789"; // no 0/O/1/l/i

function randomString(alphabet: string, length: number): string {
  let out = "";
  for (let i = 0; i < length; i++) out += alphabet[randomInt(alphabet.length)];
  return out;
}

/** 16 chars from a 31-char alphabet, about 79 bits, shown as xxxx-xxxx-xxxx-xxxx. */
export function generatePassword(): string {
  return (randomString(PASSWORD_ALPHABET, 16).match(/.{4}/g) as string[]).join("-");
}

/**
 * Client access password for a preview: 6 characters that are easy to say on the phone and share
 * around an office. Not case sensitive. Always at least 2 letters and 2 digits so it never spells a word.
 * (Admin accounts keep the long `generatePassword`.)
 */
export const ACCESS_PASSWORD_LENGTH = 6;
export function generateAccessPassword(): string {
  for (;;) {
    const pw = randomString(PASSWORD_ALPHABET, ACCESS_PASSWORD_LENGTH);
    const digits = pw.replace(/\D/g, "").length;
    if (digits >= 2 && digits <= ACCESS_PASSWORD_LENGTH - 2) return pw.toUpperCase();
  }
}

const WEAK = new Set(["password", "geslo1", "qwerty", "abc123", "letmein", "welcome", "preview", "spletne"]);

/** Checks a password the admin typed in. Returns an error message, or null when it is acceptable. */
export function validateAccessPassword(input: string): string | null {
  const pw = normalizePassword(input);
  if (!/^[a-z0-9]+$/.test(pw)) return "Use only letters A–Z and digits 0–9, so it is easy to say on the phone.";
  // Exactly 6: the same value is the code clients type on spletne.com (a box of 6 cells).
  if (pw.length !== ACCESS_PASSWORD_LENGTH) return `Use exactly ${ACCESS_PASSWORD_LENGTH} characters.`;
  const run = [...pw].every((c, i) => i === 0 || c.charCodeAt(0) - (pw.charCodeAt(i - 1)) === 1);
  if (new Set(pw).size < 3 || run || WEAK.has(pw)) return "That is too easy to guess. Mix letters and digits.";
  return null;
}

/** Users may type with spaces/dashes/caps; store and compare the canonical form. */
export function normalizePassword(input: string): string {
  return input.trim().toLowerCase().replace(/[\s-]/g, "");
}

export function normalizeCode(input: string): string {
  return input.trim().toUpperCase().replace(/[\s-]/g, "");
}

/**
 * The code on spletne.com is the client password. Generated passwords use the unambiguous alphabet, but a password
 * the partner typed may contain any letter or digit, so the pattern only checks the shape.
 */
export const CODE_PATTERN = /^[A-Z0-9]{6}$/;

/** Keyed hash of a client password / code: they are short, so without the pepper a DB leak is brute-forceable offline. */
export function hashCode(code: string, pepper: string): string {
  return createHmac("sha256", pepper).update(normalizeCode(code)).digest("hex");
}

export function generateApiToken(): string {
  return `spl_${randomBytes(32).toString("base64url")}`;
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/**
 * Reversible copy of a client access password, so the admin can show "the current password".
 * AES-256-GCM with a key derived (HKDF, own context label) from a server-side secret that is never
 * stored in the database. The scrypt hash stays the only thing that authorises a login; this copy is
 * for display to a signed-in admin only. Format: `v1.<iv>.<tag>.<ciphertext>` (base64url).
 */
function vaultKey(secret: string): Buffer {
  return Buffer.from(hkdfSync("sha256", secret, "spletne-client-password-vault", "aes-256-gcm/v1", 32));
}

export function sealSecret(plain: string, secret: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", vaultKey(secret), iv);
  const ct = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return ["v1", iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), ct.toString("base64url")].join(".");
}

/** Returns null when the value is malformed, was sealed with another secret, or was tampered with. */
export function openSecret(sealed: string, secret: string): string | null {
  const [v, iv, tag, ct] = sealed.split(".");
  if (v !== "v1" || !iv || !tag || !ct) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", vaultKey(secret), Buffer.from(iv, "base64url"));
    decipher.setAuthTag(Buffer.from(tag, "base64url"));
    return Buffer.concat([decipher.update(Buffer.from(ct, "base64url")), decipher.final()]).toString("utf8");
  } catch {
    return null; // wrong key or corrupted: treated as "not available", never as an auth decision
  }
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** Short keyed hash of an IP address: tells two devices apart in the visit log without keeping the address. */
export function hashIp(ip: string, pepper: string): string {
  return createHmac("sha256", pepper).update(`ip|${ip}`).digest("hex").slice(0, 16);
}

const STAFF_TTL_SECONDS = 30 * 24 * 60 * 60;
export const STAFF_COOKIE = "spl_staff";

/** Value of the cookie that marks a browser as ours (set at admin login), so our own opens do not count as visits. */
export function makeStaffToken(secret: string, nowSec = Math.floor(Date.now() / 1000)): { value: string; expires: Date } {
  const exp = nowSec + STAFF_TTL_SECONDS;
  const sig = createHmac("sha256", secret).update(`staff|${exp}`).digest("base64url");
  return { value: `${exp}.${sig}`, expires: new Date(exp * 1000) };
}

export function isStaffToken(value: string | undefined, secret: string, nowSec = Math.floor(Date.now() / 1000)): boolean {
  if (!value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) <= nowSec) return false;
  const want = createHmac("sha256", secret).update(`staff|${exp}`).digest("base64url");
  return safeEqual(sig, want);
}
