/** Headers for every response a protected preview sends. */
export const NO_INDEX = "noindex, nofollow, noarchive, nosnippet, noimageindex";

export function applySecurityHeaders(headers: Headers): void {
  headers.set("X-Robots-Tag", NO_INDEX);
  headers.set("Cache-Control", "private, no-store, max-age=0");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "no-referrer");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains",
  );
}

/** Explicit AI/crawler user-agents on top of the catch-all, for clarity. */
const AI_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "Applebot-Extended",
  "FacebookBot",
  "cohere-ai",
];

export const ROBOTS_TXT = [
  ...AI_AGENTS.map((ua) => `User-agent: ${ua}\nDisallow: /`),
  "User-agent: *\nDisallow: /",
  "",
].join("\n\n");
