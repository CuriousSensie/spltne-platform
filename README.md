# spletne-platform

Password-protected, bot-hostile preview sites for Spletne.com, with text the partner edits in an admin.

```
spletne.com (../site)      app.spletne.com (apps/admin)          <slug>.spletne.com (sites/*)
 code form  ───────────▶   code → host + login ticket,    ◀────   one Vercel project per site,
                           content API, partner UI                gate + content from the admin
```

| Path | What |
|---|---|
| `packages/guard` | `proxy.ts` factory + password gate: nothing is served before login (pages, `_next/static`, assets, server actions), host-bound signed sessions, noindex/no-store headers, deny-all `robots.txt` naming AI crawlers, Turnstile hook |
| `packages/content` | `defineContent` (zod → JSON Schema for the admin form), `resolveContent`, content client, JSX hard-coded-text linter |
| `packages/next-steps` | the block under every site's footer: days left, the offer, an order form with attachments and a "Delete" pop-up; same copy on every preview (`copy.ts`); both post to the admin |
| `apps/admin` | Mongo-backed control plane: password verify, code resolve, content API, partner UI (sites, access, text editor, publish); emails via Resend |
| `templates/scaffold` | what every new site starts from |
| `tools/cli` | `spletne new-site / sync-schema / lint / check / teardown / create-admin` (`check` measures the rendered page against the template limits) |
| `playbook` | template-track flow, rules, section menus and prompts (see `playbook/README.md`) |
| `e2e` | `pnpm e2e`: whole system on localhost with a real browser (43 checks, `E2E_MONGO=1` runs it against Atlas in a throwaway db) |

## Everyday use
```
pnpm install
export ADMIN_URL=https://app.spletne.com ADMIN_API_KEY=...
pnpm --filter @spletne/cli spletne new-site kavarna-cebelica --name "Kavarna Čebelica" --email lastnik@x.si --vercel
#  → build the design in sites/kavarna-cebelica/src, ALL visible text in src/content.ts
pnpm --filter @spletne/cli spletne lint kavarna-cebelica       # fails on hard-coded text in JSX
pnpm --filter @spletne/cli spletne sync-schema kavarna-cebelica
#  → partner edits text in the admin; "Set password" shows the one code the client needs
```
Rules for generated sites (put these in the generation prompt): no string literals in JSX, every string/alt/meta comes from `getContent()`; import images from `src/` (gated under `_next/static`) rather than `public/`, until `public/` is verified on Vercel.

## Checks
`pnpm test` (unit), `pnpm typecheck`, `pnpm e2e`. Real-Mongo contract tests run when `MONGO_TEST_URI` is set.

## One code for spletne.com and the gate
A preview has a single client code: its 6-character password. Typing it in the box on spletne.com finds the preview (`codeHash` is a keyed hash of the password, set whenever the password is set) and the control plane hands back a one-minute, single-use **login ticket**; the browser goes to `https://<slug>.spletne.com/gate?t=<ticket>`, the gate redeems it (`POST /api/sites/redeem`) and the client is inside without typing anything. Opening the preview link directly (email) still shows the password form.
- Custom passwords must be exactly 6 letters/digits and unique across previews (the admin says so if not).
- Brute force: a correct guess on spletne.com is access, so lookups are limited per IP (10 misses / 15 min) **and** globally (300 misses / hour, then everyone waits). Add Turnstile to the box if this ever matters.
- The ticket page answers 200 plus a self-refresh instead of a redirect, because the session cookie is `SameSite=Strict`.
- Sites deployed before this change ignore the ticket and show the password form; redeploy them to get auto-login.
- **Existing previews** keep their old random code until you run `spletne sync-codes` (dry run) and `spletne sync-codes --apply` after deploying the admin; previews without a stored password copy need "Set password" once.

## Client requests
A client's Delete click or order form is stored in the admin (home page "Needs attention", and on the site's page) and mailed to `NOTIFY_EMAIL` via Resend. Delete revokes access at once (password, code, open sessions); within 24 h run `spletne teardown <slug> --yes` (also blanks the client's name and email and drops their requests; remove the client's assets from git history and the request emails from the inbox by hand). Orders: the preview's order form mails us the client's files (only their names are stored); right after, the same dialog asks the client to confirm the order ("Potrditev naročila": terms, reference permission), which is stored (site page "Order" card) and mailed as its own email ("[1/2] Design content", then "[2/2] Order confirmed"); the partner then sends the 59 € Stripe payment link. The preview's days start when the client password is set. Client sites carry no legal links or pages until the client supplies them.

## Lifecycle (manual)
A preview locks itself at its expiry date (login is refused, sessions end), no job needed. The partner extends it by any number of days (1-365) or disables it in the admin; a preview that had ended (ran out, disabled, or deleted by the client) is re-enabled for the typed number of days from now, never "what was left + days". To remove a site for good: `spletne teardown <slug> --yes` (deletes the Vercel project, marks it deleted, removes the folder).

## Deploying
DNS stays at Spaceship (no nameserver move, so email records are untouched):
1. **DNS**: add CNAME `app` and a wildcard CNAME `*` pointing at the target Vercel shows when you add `app.spletne.com`. Existing `www`, `@` and MX records stay as they are.
2. **Resend**: add and verify `spletne.com` in Resend (it gives DKIM/SPF records to add at Spaceship), create an API key.
3. **Admin**: Vercel project, root `apps/admin`, env from `apps/admin/.env.example`, domain `app.spletne.com`.
4. **spletne.com** project: add `CONTROL_PLANE_URL=https://app.spletne.com` and `MARKETING_API_KEY` (same as admin).
5. **Per site**: `new-site --vercel` creates the project (root `sites/<slug>`), env and the `<slug>.spletne.com` domain. Needs `VC_TOKEN`, `VC_TEAM_ID`, `VC_GIT_REPO`. Commit `pnpm-lock.yaml` with the new site.
6. Vercel Firewall on each preview project: Bot Protection, AI Bots ruleset (deny), rate-limit rule on `POST /gate`.
7. First partner login: `spletne create-admin partner@spletne.com`.

## Limits worth knowing
- Nothing stops a logged-in human from screenshotting, or an agent driving a browser after being handed the password. The gate, lockouts, bot rules and expiry make that costly and traceable, not impossible.
- Vercel API calls in `tools/cli/src/vercel.ts` and `apps/admin/src/lib/vercel.ts` follow the REST docs but have not run against a real team.
