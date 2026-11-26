import { createGateHandlers, createMemoryRateLimiter, type VerifyResult } from "@spletne/guard";
import { env } from "@/lib/env";

async function verifyPassword(input: { password: string; ip: string; host: string }): Promise<VerifyResult> {
  const res = await fetch(`${env.controlPlaneUrl.replace(/\/$/, "")}/api/sites/verify`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.apiToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(input),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Control plane verify failed: HTTP ${res.status}`);
  return (await res.json()) as VerifyResult;
}

export const { GET, POST } = createGateHandlers({
  secret: env.sessionSecret,
  secureCookie: env.secureCookie,
  verifyPassword,
  turnstile: env.turnstile,
  // Per-instance burst limit; the control plane enforces the real lockout.
  rateLimiter: createMemoryRateLimiter({ limit: 20, windowMs: 60_000 }),
});

