import { randomInt } from "node:crypto";

export const RESERVED_SLUGS = new Set([
  "www", "app", "admin", "api", "mail", "smtp", "imap", "pop", "ftp", "ns1", "ns2",
  "staging", "dev", "test", "preview", "status", "docs", "blog", "cdn", "static",
  "assets", "login", "dashboard", "support", "help", "shop", "store", "billing",
  "vercel", "spletne", "root", "webmail", "autodiscover", "autoconfig",
]);

const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/;

export function validateSlug(slug: string): string | null {
  if (!SLUG_RE.test(slug)) return "Slug must be 1-40 chars: a-z, 0-9, inner hyphens.";
  if (slug.includes("--")) return "Slug must not contain double hyphens.";
  if (RESERVED_SLUGS.has(slug)) return `"${slug}" is reserved.`;
  return null;
}

/** "Kavarna Čebelica d.o.o." -> "kavarna-cebelica-d-o-o" */
export function slugify(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
}

export function withRandomSuffix(slug: string, length = 4): string {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < length; i++) s += alphabet[randomInt(alphabet.length)];
  return `${slug.slice(0, 35)}-${s}`;
}

export const hostFor = (slug: string, rootDomain: string): string => `${slug}.${rootDomain}`;
