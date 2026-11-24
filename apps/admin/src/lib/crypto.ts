import {
  createHash,
  createHmac,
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
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // matches /^[A-HJKMNP-Z2-9]{6}$/

function randomString(alphabet: string, length: number): string {
  let out = "";
  for (let i = 0; i < length; i++) out += alphabet[randomInt(alphabet.length)];
  return out;
}

/** 16 chars from a 31-char alphabet, about 79 bits, shown as xxxx-xxxx-xxxx-xxxx. */
export function generatePassword(): string {
  return (randomString(PASSWORD_ALPHABET, 16).match(/.{4}/g) as string[]).join("-");
}

/** Users may type with spaces/dashes/caps; store and compare the canonical form. */
export function normalizePassword(input: string): string {
  return input.trim().toLowerCase().replace(/[\s-]/g, "");
}

export function generatePreviewCode(): string {
  return randomString(CODE_ALPHABET, 6);
}

export function normalizeCode(input: string): string {
  return input.trim().toUpperCase().replace(/[\s-]/g, "");
}

export const CODE_PATTERN = /^[A-HJKMNP-Z2-9]{6}$/;

/** Keyed hash: codes are short, so without the pepper a DB leak is brute-forceable offline. */
export function hashCode(code: string, pepper: string): string {
  return createHmac("sha256", pepper).update(normalizeCode(code)).digest("hex");
}

export function generateApiToken(): string {
  return `spl_${randomBytes(32).toString("base64url")}`;
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}
