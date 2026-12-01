function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var ${name}`);
  return value;
}

/** Read lazily-but-once; a missing secret must fail loudly, never fall back to a default. */
export const env = {
  slug: required("SITE_SLUG"),
  sessionSecret: required("SITE_SESSION_SECRET"),
  apiToken: required("SITE_API_TOKEN"),
  revalidateToken: required("SITE_REVALIDATE_TOKEN"),
  controlPlaneUrl: required("CONTROL_PLANE_URL"),
  secureCookie: !process.env.SITE_INSECURE_COOKIES,
  turnstile:
    process.env.TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY
      ? { siteKey: process.env.TURNSTILE_SITE_KEY, secretKey: process.env.TURNSTILE_SECRET_KEY }
      : undefined,
};
