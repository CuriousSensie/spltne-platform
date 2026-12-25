import { createGateHandlers, createMemoryRateLimiter, type VerifyResult } from "@spletne/guard";
import { env } from "@/lib/env";

/** Asks the control plane; it holds the hashes, the lockouts and the one-time login tickets. */
async function callControlPlane(path: string, body: Record<string, string>): Promise<VerifyResult> {
  const res = await fetch(`${env.controlPlaneUrl.replace(/\/$/, "")}${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.apiToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Control plane ${path} failed: HTTP ${res.status}`);
  return (await res.json()) as VerifyResult;
}

export const { GET, POST } = createGateHandlers({
  secret: env.sessionSecret,
  secureCookie: env.secureCookie,
  verifyPassword: (input) => callControlPlane("/api/sites/verify", input),
  // `/gate?t=<ticket>`: a client who typed their code on spletne.com arrives already signed in.
  redeemTicket: (input) => callControlPlane("/api/sites/redeem", input),
  turnstile: env.turnstile,
  // Per-instance burst limit; the control plane enforces the real lockout.
  rateLimiter: createMemoryRateLimiter({ limit: 20, windowMs: 60_000 }),
});
