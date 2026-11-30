/**
 * Attachment rules for the order form, shared by the browser, the site's server action and the control plane, so all
 * three agree. The total stays under Vercel's 4.5 MB request-body limit with room for the form fields; photos are
 * shrunk in the browser first (see `shrink.ts`), so a normal logo plus a few photos fit.
 */
export const MAX_FILES = 5;
export const MAX_TOTAL_MB = 4;
export const MAX_TOTAL_BYTES = MAX_TOTAL_MB * 1_000_000;

/** MIME type → the extensions it may carry. Images, PDF and Word, like the form on spletne.com. */
export const ALLOWED_TYPES: Readonly<Record<string, readonly string[]>> = {
  "image/png": ["png"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/webp": ["webp"],
  "image/gif": ["gif"],
  "image/svg+xml": ["svg"],
  "application/pdf": ["pdf"],
  "application/msword": ["doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ["docx"],
};

/** The `accept` attribute for the file input. */
export const ACCEPT = Object.keys(ALLOWED_TYPES).join(",");

export type FileProblem = "count" | "total" | "type";

export interface FileLike {
  name: string;
  type: string;
  size: number;
}

const extension = (name: string): string => name.slice(name.lastIndexOf(".") + 1).toLowerCase();

/** Type known and matching the extension. Browsers sometimes leave `type` empty, so the extension alone is enough then. */
export function allowedFile(f: FileLike): boolean {
  const ext = extension(f.name);
  if (f.type) return ALLOWED_TYPES[f.type]?.includes(ext) ?? false;
  return Object.values(ALLOWED_TYPES).some((exts) => exts.includes(ext));
}

/** The first rule a set of files breaks, or null. Empty files are ignored by callers before this. */
export function checkFiles(files: readonly FileLike[]): FileProblem | null {
  if (files.length > MAX_FILES) return "count";
  if (files.some((f) => !allowedFile(f))) return "type";
  if (files.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL_BYTES) return "total";
  return null;
}

const startsWith = (bytes: Uint8Array, sig: readonly number[], offset = 0): boolean =>
  sig.every((b, i) => bytes[offset + i] === b);

/**
 * Server side: do the first bytes match the claimed type? Stops a renamed executable from being mailed to us as
 * "logo.png". SVG is text, so it is checked for an <svg> tag instead; Word files are checked by their container.
 */
export function contentMatchesType(bytes: Uint8Array, type: string, name: string): boolean {
  const ext = extension(name);
  const t = type || Object.entries(ALLOWED_TYPES).find(([, exts]) => exts.includes(ext))?.[0] || "";
  switch (t) {
    case "image/png": return startsWith(bytes, [0x89, 0x50, 0x4e, 0x47]);
    case "image/jpeg": return startsWith(bytes, [0xff, 0xd8, 0xff]);
    case "image/gif": return startsWith(bytes, [0x47, 0x49, 0x46, 0x38]);
    case "image/webp": return startsWith(bytes, [0x52, 0x49, 0x46, 0x46]) && startsWith(bytes, [0x57, 0x45, 0x42, 0x50], 8);
    case "application/pdf": return startsWith(bytes, [0x25, 0x50, 0x44, 0x46]);
    case "application/msword": return startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0]);
    case "application/vnd.openxmlformats-officedocument.wordprocessingml.document": return startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]);
    case "image/svg+xml": return /<svg[\s>]/i.test(new TextDecoder().decode(bytes.subarray(0, 4096)));
    default: return false;
  }
}

/** Keeps attachment names safe for mail headers and file systems. */
export function safeFileName(name: string): string {
  const cleaned = name.replace(/[^\p{L}\p{N}._ -]/gu, "_").replace(/^\.+/, "").slice(0, 100);
  return cleaned || "priloga";
}
