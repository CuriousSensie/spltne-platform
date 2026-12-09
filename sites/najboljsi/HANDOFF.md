# HANDOFF: NČS, najboljši čistilni servis d.o.o. (slug `najboljsi`)

State: built locally and checked, **not committed, not deployed**. `spletne sync-schema najboljsi` was **not run** (needs admin credentials); run it after review because `content.ts` has local sections (`hero`, `explorer`, `why`, `area`, `cta`).

## What is on the page (6 sections)
1. **Hero**: "Čistimo od strehe do tal." (their own phrase), real van photo hung under the logo's drip bar, a card with what is printed on the van (verified from the photo), a small real floor-machine photo, proof strip (od 2023 / 5 ocen / 7 primerov), one call button.
2. **Kje vse čistimo** (wow): drawn building cross-section with 5 stops (roof and panels, facade at height, interior, industrial floor, paving). A marker descends to the chosen stop; the panel shows their service wording and either a **real before/after slider (all 7 pairs)** or a drawing tagged "Ilustracija". `src/components/Explorer.tsx`, `Slider.tsx`, `Scenes.tsx`, `src/lib/media.ts`.
3. **Zakaj NČS** (dark): 4 pillars, the 5 omisli.si reviews verbatim, 4 real work photos.
4. **Kje delamo**: seat, registry date, the "five friends" story (claim), real kindergarten photo.
5. **FAQ** (4, native `<details>`), 6. **Kontakt**: phone, address, "what to tell us" chips (from their inquiry text). No form, **no e-mail button**.
Header = logo wordmark + one call button; footer has the logo, address, phone, Facebook link (their footer link). No legal text.

Design system "Kapljica": logo teal `#5A9FAB`, petrol ink `#0B2830`, foam/mist, orange `#F28A24` (their floor machine) only on calls and the active stop; Archivo (width axis via `font-stretch`, 112-125%) + Schibsted Grotesk, self-hosted in `src/fonts`; the logo's drip bar hangs from sections, sparkle bullets, blueprint grid behind the explorer. Mobile: the drawing becomes a numbered stop strip.

## Check output
- `pnpm --filter @spletne/cli spletne lint najboljsi` → `lint ok`
- `pnpm typecheck` clean; `pnpm build` compiled (routes `/`, `/gate`, `/api/revalidate`, `/icon.png`)
- `pnpm --filter @spletne/cli spletne check najboljsi --port 3294` →
  `INFO  page-height: 4.1 screens at 1920px (4376px).` · `INFO  page-height-mobile: 7.8 screens at 390px.` · `check ok`
- Explorer section height, every stop: 880-985px at 1280 and 1920 (limit 1080). Screenshots checked by eye at 1920, 1440, 1280, 390. Slider drag, keyboard and thumbnails tested with Playwright.
- `next dev` shows "2 Issues" locally only because the control plane is unreachable (content falls back to defaults).

## MISSING (not on the page)
E-mail (none on any marketing page; `contact.email` is empty so the button and footer item hide; set it and they appear) · which phone is current · owner/team names and faces · towns served · opening hours · response time (their form says 3 working days; not used) · certificates, insurance, height-work training/equipment · permission to show reference logos · real photos of facade, height and solar work · vector logo (their PNG is raster; wordmark cropped from the og card).

## DEFAULT
None shown. (The 3-step process is a backup; the real inquiry inputs are the "Ob klicu povejte" chips.)

## Stock vs real
- **Stock: none.** The 72 stock/edited images on their site are not used; no AI images.
- **Real, used:** van (`22.2` crop), 7 before/after composites split into 14 files (untouched, no grade), kindergarten floor machine, orange machine with foam, scraper detail, coating application, warehouse floor, logo wordmark, star (favicon).
- **Drawn, not photos:** the building section, the solar scene and the facade scene (tagged "Ilustracija" on the page). **Replace with real photos when the client has them** (solar and facade at height are the main gap).
- Not used: `22.1` van, `ncs-2/7/8/12`.

## Company CLAIMS to confirm
All service wording (redna / generalna / zunanje / specialna) · "po vsej Sloveniji" · "pet prijateljev, družinski člani, mlada ekipa z večletnimi izkušnjami" · "tlak prilagodimo materialu" · "varne, neagresivne metode", "vizualni pregled", "pregled z dronom" · "tudi med zaustavitvami" · "z ustrezno varovalno opremo" · "redna čiščenja po vnaprej dogovorjenem planu" · "en klic za vse" (our wording from the four service groups) · that the 7 pairs and 4 work photos are their own jobs (captions name only the surface/job type; "vrtec" is from the file name; "Raycap" is **not** named) · the van lettering.
Verified: registry date 13. 10. 2023 (Okrožno sodišče Kranj), address, phone on their site.

## Claims NOT used (on purpose)
"4 leta delovanja" (registry: Oct 2023, use "od 2023") · "200+ strank" and "1000+ čiščenj letno" (unsupported, inconsistent with "več kot 50" and 2 employees) · "najboljši" as a claim ("vrhunska kakovost", "najvišja skrbnost", "hiter odziv") · the reference logos (Inea, Raycap, Lesnina MG oprema, 2 unidentified): no permission, tiny files · LinkedIn "11-50 employees" · opening hours from the SEO plugin.
Conflict: the van prints **030 325 355** and info@ncs-doo.net; the site and legal notice say 040 898 798. Page uses 040 898 798.

## Differences from the brief
None in structure. Note: the omisli.si reviews are **third-party**, not on their own pages (the lead said none were found): shown with names as published (initials), dates, "5,0 od 5 na omisli.si", also in the hero strip. Delete `why.reviews` and `hero.trust[1]` if the partner or client prefers.

## What to ask the client
1. E-mail to show, and which phone is current. 2. Are the 7 before/after pairs and work photos theirs; may the kindergarten and "Raycap" jobs be shown (we name neither)? 3. Photos of solar and facade/height jobs (replace the two drawings). 4. OK to show the omisli reviews; any Google/Facebook reviews. 5. "4 leta" vs 2023: is there a predecessor? headcount? 6. Which towns they really serve; is "po vsej Sloveniji" true for height and industrial jobs? 7. Real response time and what happens after the first call (site visit, written scope). 8. Insurance, height-work equipment and training, any certificate. 9. Vector logo.

## Next
Partner review of `BRIEF.md` and the preview; native-speaker pass on the Slovenian copy (not done); `spletne sync-schema najboljsi`; commit with the lockfile only when asked.
