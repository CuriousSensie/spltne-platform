#!/usr/bin/env tsx
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { api, apiConfig } from "./api";
import { lintSite } from "./lint";
import { measure, startDev } from "./check";
import { doctor, shots } from "./preview";
import { evaluate } from "./rules";
import {
  SLUG_RE, copyScaffold, exists, newSessionSecret, removeDir, writeEnvFile, type SiteEnv,
} from "./scaffold";
import { addDomain, createProject, setEnv, vercelConfig } from "./vercel";

const ROOT = resolve(import.meta.dirname, "../../..");
const siteDir = (slug: string) => join(ROOT, "sites", slug);

const USAGE = `spletne <command>
  new-site <slug> --name "Business" --email owner@x.si [--vercel] [--show-secrets]
  sync-schema <slug>        push src/content.ts schema + defaults to the admin
  lint <slug>               fail on hard-coded visible text in JSX
  check <slug> [--url U] [--port N]  measure the rendered page against the template limits (starts next dev unless --url)
  doctor [--url U]          can this shell run a dev server, Chromium and reach the client's site
  shots <slug> [--url U] [--port N]  screenshots (full + screen tiles) into sites/<slug>/.shots
  teardown <slug> --yes     delete Vercel project + mark deleted + remove folder
  sync-codes [--apply]      make every preview's spletne.com code equal its password (dry run without --apply)
  create-admin <email>      create a partner login (password printed once)
Env: ADMIN_URL, ADMIN_API_KEY, [VC_TOKEN, VC_TEAM_ID, VC_GIT_REPO]`;

function needSlug(slug: string | undefined): string {
  if (!slug || !SLUG_RE.test(slug)) throw new Error(`Provide a valid slug (got "${slug ?? ""}")`);
  return slug;
}

async function syncSchema(slug: string): Promise<void> {
  const file = join(siteDir(slug), "src", "content.ts");
  const mod = (await import(pathToFileURL(file).href)) as { content?: { jsonSchema: Record<string, unknown>; defaults: unknown } };
  if (!mod.content) throw new Error(`${file} must export \`content\` from defineContent()`);
  await api(apiConfig(), "PUT", `/api/admin/sites/${slug}/schema`, {
    schemaJson: mod.content.jsonSchema,
    defaults: mod.content.defaults,
  });
}

async function newSite(slug: string, values: { name?: string; email?: string; vercel?: boolean; "show-secrets"?: boolean }): Promise<void> {
  if (!values.name || !values.email) throw new Error("--name and --email are required");
  const cfg = apiConfig();
  const dir = siteDir(slug);
  await copyScaffold(join(ROOT, "templates", "scaffold"), dir, slug);
  try {
    const created = await api<{ host: string; password: string; apiToken: string; revalidateToken: string; expiresAt: string }>(
      cfg, "POST", "/api/admin/sites", { slug, businessName: values.name, contactEmail: values.email },
    );
    const env: SiteEnv = {
      SITE_SLUG: slug,
      SITE_SESSION_SECRET: newSessionSecret(),
      SITE_API_TOKEN: created.apiToken,
      SITE_REVALIDATE_TOKEN: created.revalidateToken,
      CONTROL_PLANE_URL: cfg.baseUrl,
    };
    await writeEnvFile(join(dir, ".env.local"), env);

    if (values.vercel) {
      const v = vercelConfig();
      const project = await createProject(v, slug);
      await api(cfg, "PATCH", `/api/admin/sites/${slug}`, { vercelProjectId: project.id });
      await setEnv(v, project.id, env);
      await addDomain(v, project.id, created.host);
      console.log(`Vercel project ${project.id} created, env set, domain ${created.host} added. Push the monorepo to deploy.`);
    }

    await syncSchema(slug);
    console.log(`Created ${created.host} (expires ${created.expiresAt}). Edit sites/${slug}/src, then \`spletne lint ${slug}\`.`);
    if (values["show-secrets"]) console.log(`password: ${created.password}`);
    else console.log("Open the site in the admin and press “Set password” to create the client password.");
  } catch (error) {
    // Don't leave a half-created folder behind that blocks a retry.
    await removeDir(dir);
    throw error;
  }
}

async function main(): Promise<void> {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      name: { type: "string" }, email: { type: "string" },
      vercel: { type: "boolean" }, yes: { type: "boolean" }, apply: { type: "boolean" }, url: { type: "string" }, port: { type: "string" }, "show-secrets": { type: "boolean" },
    },
  });
  const [command, arg] = positionals;
  switch (command) {
    case "new-site": return newSite(needSlug(arg), values);
    case "sync-schema": return syncSchema(needSlug(arg));
    case "lint": {
      const slug = needSlug(arg);
      const reports = await lintSite(siteDir(slug));
      for (const r of reports) console.error(`${r.file}:${r.line}  ${r.kind}  "${r.text}"`);
      if (reports.length) throw new Error(`${reports.length} hard-coded string(s): move them into src/content.ts`);
      console.log("lint ok");
      return;
    }
    case "check": {
      const slug = needSlug(arg);
      const dev = values.url ? null : await startDev(siteDir(slug), Number(values.port ?? 3290));
      try {
        const findings = evaluate(await measure(values.url ?? (dev as { url: string }).url));
        for (const f of findings) console.log(`${f.level.toUpperCase().padEnd(5)} ${f.rule}: ${f.message}`);
        const errors = findings.filter((f) => f.level === "error").length;
        if (errors) throw new Error(`${errors} rule violation(s)`);
        console.log("check ok");
      } finally {
        dev?.stop();
      }
      return;
    }
    case "doctor": {
      const results = await doctor(values.url);
      for (const r of results) console.log(`${r.ok ? "OK  " : "FAIL"}  ${r.name}: ${r.detail}`);
      if (results.some((r) => !r.ok)) throw new Error("Stop: fix the environment before building (playbook/CODEX.md, step 0). A site that cannot be seen cannot be finished.");
      return;
    }
    case "shots": {
      const slug = needSlug(arg);
      const dev = values.url ? null : await startDev(siteDir(slug), Number(values.port ?? 3290));
      try {
        for (const file of await shots(values.url ?? (dev as { url: string }).url, join(siteDir(slug), ".shots"))) console.log(file);
      } finally {
        dev?.stop();
      }
      return;
    }
    case "teardown": {
      const slug = needSlug(arg);
      if (!values.yes) throw new Error("Refusing without --yes");
      await api(apiConfig(), "DELETE", `/api/admin/sites/${slug}`);
      if (await exists(siteDir(slug))) await removeDir(siteDir(slug));
      console.log(`Torn down ${slug}`);
      return;
    }
    case "sync-codes": {
      const report = await api<Record<string, string[]>>(apiConfig(), "POST", "/api/admin/migrate-codes", { apply: Boolean(values.apply) });
      console.log(values.apply ? "APPLIED" : "DRY RUN (add --apply to write)");
      for (const [kind, slugs] of Object.entries(report)) console.log(`${kind}: ${slugs.length}${slugs.length ? `  ${slugs.join(", ")}` : ""}`);
      return;
    }
    case "create-admin": {
      if (!arg) throw new Error("Provide an email");
      const r = await api<{ email: string; password: string }>(apiConfig(), "POST", "/api/admin/admins", { email: arg });
      console.log(`${r.email}\npassword: ${r.password}\n(shown once)`);
      return;
    }
    default:
      console.log(USAGE);
      if (command) process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
