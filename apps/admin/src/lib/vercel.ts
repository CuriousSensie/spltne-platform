/**
 * Minimal Vercel REST client for project teardown (`spletne teardown`).
 */
export async function deleteVercelProject(projectId: string): Promise<void> {
  const token = process.env.VC_TOKEN;
  if (!token) throw new Error("VC_TOKEN not set");
  const team = process.env.VC_TEAM_ID;
  const url = `https://api.vercel.com/v9/projects/${encodeURIComponent(projectId)}${team ? `?teamId=${encodeURIComponent(team)}` : ""}`;
  const res = await fetch(url, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
  // 404 = already gone, which is what we wanted.
  if (!res.ok && res.status !== 404) {
    throw new Error(`Vercel project delete failed: HTTP ${res.status}`);
  }
}
