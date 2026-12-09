# HANDOFF: Suprima (v2, redone 2026-12-09)

State: built locally and checked, **not committed, not deployed**. The live preview (suprima.spletne.com) still shows v1. After the partner's review: commit, `spletne sync-schema suprima` (the editable fields changed: new `plan` and `why` sections, extended `hero`), then deploy `staging` to the project (or merge to `main`).

## What is on the page (6 sections)
1. **Hero**: "Čisto po dogovorjenem planu." + who we clean for (chips from their own customer list) + call/e-mail, arched photo with the brand's bubbles and a "v registru od leta 2016" stamp.
2. **Plan čiščenja** (wow component, dark): tabs Dnevno / Tedensko / Mesečno / Generalno; the real task list (their wording from /storitve) ticks itself with a progress count when scrolled into view. All ticked without JavaScript or with reduced motion; keyboard (arrow keys) and screen-reader (tablist, live count) supported. `src/components/PlanSheet.tsx`.
3. **Zakaj Suprima**: four pillars from their own values + the one real photo (B&W, graded aqua).
4. **Kje delamo**: where, registry year, 10 reference logos (their claim).
5. **FAQ** (5 questions), **6. Kontakt** (tel/mailto only).

Design system "Prima": ink navy / logo blue / bubble aqua on paper, glove yellow only on call buttons, tick mint only on dark. Fraunces + Instrument Sans (self-hosted). Different from v1 (Bricolage + Albert, blue gradients).

## Check output (`spletne check suprima`)
`check ok`. 3.9 screens at 1920px (4221px), 7.3 on mobile; 6 sections; no forms; noindex; no external requests. `spletne lint`, `pnpm typecheck`, `pnpm build` clean. Screenshots checked at 1440 and 390 by eye.

## MISSING (not on the page)
Opening hours · towns served beyond "Dolenjska in širše" (the `areas` list is empty on purpose) · headcount · certificates (none found) · testimonials (none exist anywhere) · insurance · response time · prices · equipment/product names · vector logo (their PNG is soft, ask for a vector) · more real photos.

## STOCK / real photos
- **Real:** `src/assets/ekipa.jpg` (staff member in a Suprima jacket next to a van; only real photo, 540px, B&W). Shown at about 340px. **Ask the client for OK**, a person is in it; no name or caption is used.
- **Stock (replace when real photos exist):** `src/assets/hero.jpg` (blue spray bottle and yellow gloves; it is on the company's own site, so it counts as stock). No people stock photos used. No AI generator was available.
- Reference logos are theirs; some are tiny (SŽ ŽIP 140px).

## Company CLAIMS to confirm
"po celi dolenjski regiji in širše" · "Spoštujemo roke in obljube" · eco products, modern equipment, strojno čiščenje · the task lists per frequency (adapted from /storitve; "Osnovno čiščenje: obseg, dogovorjen z vami" is our wording) · the 10 reference logos and the number 10 (need permission and contacts) · "Od pisarne do laboratorija" (their list incl. bolnišnice, laboratoriji).
Registry fact (VERIFIED, AJPES/Bizi): registered 1 Oct 2016, owner Simon Judež s.p. The old site's "7 let izkušenj" is not used (it conflicts with the registry).

## Differences from the brief
None. Backups not built: "Kako poteka" (3 default steps), Dolenjska map (needs the towns).

## Next
Partner review of the page and `BRIEF.md`. Slovenian copy has not had a native-speaker check yet.
