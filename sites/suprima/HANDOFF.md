# HANDOFF: suprima preview

## Status
Built from the template-track playbook (`playbook/`). Local only: no admin record, no Vercel project, no commit.
Checks run 2026-12-08: `spletne lint suprima` ok · `pnpm typecheck` ok · `pnpm build` ok · `spletne check suprima` ok (3.3 screens at 1920px, 6 sections, no forms, noindex, no external requests).

## Not done (needs credentials or a decision)
- `spletne new-site` was not used (no `ADMIN_URL`/`ADMIN_API_KEY`); the folder was copied from the scaffold and `.env.local` has random local secrets. To register it: create the site in the admin, put its `SITE_API_TOKEN`/`SITE_REVALIDATE_TOKEN` into `.env.local`, then `spletne sync-schema suprima`. The dev log shows `[next-steps] ... HTTP 404` until then (expected).
- Vercel project, firewall, DNS, "Set password".

## MISSING
Legal name and registry data, opening hours, headcount, any real photos of their work, own process description.

## DEFAULT
"How it works" steps (derived from their inquiry page, see RESEARCH.md).

## Company's own claims, confirm with them
"7 let izkušenj", the 10 reference logos (third-party trademarks shown on their own site; confirm they may be shown and that each is a real client), eco products and modern technology (FAQ), "po celi dolenjski regiji in širše". Left out: the "5 zvezdična ocena" counter.

## Images
- Hero photo is the stock photo from their own site (a person mopping a corridor). Per `RULES.md` replace it with an AI-generated or real photo before this goes to the client.
- Logo is a crop of their low-resolution PNG (941px wide); ask for a vector.

## Open copy questions (native speaker)
Short sentences were rewritten from their text. Their "odnos smeti" (a typo) became "odnašanje smeti"; please check that and the FAQ answers.
