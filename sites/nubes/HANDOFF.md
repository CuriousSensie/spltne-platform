# HANDOFF: Čistilni servis Nubes (2026-12-10)

State: built locally and checked, **not committed, not deployed**. After the partner's review: `spletne sync-schema nubes` (not run: needs admin credentials; the `hero`, `prices`, `process`, `voices`, `rental`, `area` sections are local schemas), then commit with the lockfile.

## What is on the page (7 sections)
1. **Hero**: "Garnituro očistimo kar pri vas doma." + call/e-mail + three proof points + the **before/after slider** + a taped quote sticker (Meta S., verbatim excerpt).
2. **Cenik**: their informative price list as six receipt cards (sofas, chairs, mattresses, carpets, vehicles, general cleaning extras).
3. **Kako poteka**: 4 steps (their method, shortened) and a time ruler (work 2-4 h, drying 1-24 h).
4. **Mnenja strank**: the three real quotes, verbatim (typos and emoji kept), with a note that they are shown as on the company's site.
5. **Raje sami? Najem stroja** (company-specific): Kärcher Puzzi 10/1, 40 € na dan, the honest "inexperienced cleaning can make it worse" note.
6. **Kdo smo in kje delamo**: Tomaž Humar s.p., v registru od 1. 8. 2016, Domžale + Slovenska Bistrica, "delujemo po vsej Sloveniji" (claim).
7. **Kontakt**: tel and mailto only, address.

## Wow component: "Prej / Potem" slider (`src/components/BeforeAfter.tsx`)
Six real jobs cropped from the PREJ/POTEM collages (`src/assets/jobs/`, labels cut away, no colour grading so the result is not faked). Drag, keyboard (arrows, Home/End, Shift = bigger step; `role="slider"`), picker buttons with thumbnails, demo sweep on first view (off with reduced motion), `touch-action: pan-y` so mobile scrolling works. Alt texts for all 12 photos are in `content.ts`. Without JavaScript it shows the first pair split 50/50.

Design system "Oblaček": sky `#2a9fd6` (from the logo), deep ocean, warm ink, confetti colours from the logo; tangerine only for calls. Bricolage Grotesque + Atkinson Hyperlegible Next, self-hosted. Cloud-scalloped section edges, confetti tiles, receipt cards.

## Check output
```
lint ok
pnpm typecheck: clean
pnpm build: compiled, routes / /_not-found /api/revalidate /gate /icon.png
spletne check nubes --port 3292:
INFO  page-height: 4.9 screens at 1920px (5284px).
INFO  page-height-mobile: 10.6 screens at 390px.
check ok
```
Screenshots checked by eye at 1440, 1920 and 390; slider drag, keyboard and picker tested in the browser (value 50 → 85 on drag, 45 on ArrowLeft after picking "Fotelj").

## MISSING (not on the page)
Opening hours · response time · Facebook/Google links and ratings · team beyond the owner · certificates · insurance · guarantee / what happens if a stain stays · travel fee and minimum job price · products and machines used on jobs · raw before/after originals and newer jobs · vector logo (their 170 px JPEG is used, soft at 60 px height; favicon cloud cropped from it) · whether prices include VAT (registry: not a VAT payer) · rental terms (deposit, pickup).

## DEFAULT
Step 1 "Pokličete": their site says the process starts with an ogled and agreeing wishes and price; the call is our wording. Steps 2-4 are their method, shortened.

## Stock / real photos
- **Real:** 12 crops in `src/assets/jobs/` (2021 collages from their site), logo, favicon.
- **Manufacturer image (not theirs):** `src/assets/puzzi.png`, Kärcher product shot from their rental page, captioned as such. Replace with a photo of their machine when they have one.
- **Stock: none.** Not used: the dark-sofa snapshot (a clean sofa, not clearly a result), the 526 px collages (panels too small to crop clean).
- Photos are from 2021 and phone quality; the crops are shown up to about 600 px, so they are soft on large screens.

## Company CLAIMS to confirm
"Delujemo po vsej Sloveniji" · "pozorni na občutljive predmete in spoštujemo zasebnost" · times 2-4 h / 2-5 h and drying 1-24 h · "enkrat letno" · general cleaning: the customer is called at the end to see the result · rental: "Brez nakupa" and use cases (garnitura, avtosedeži, vzmetnice, preproge, madeži) · "ekstrakcijski stroj" in the hero is our reading of their "ekstrakcijsko sesamo" (they name Puzzi only for rental) · the price list is "informativni", the 180×200 and 200×200 mattress rows share one price on their page.
Registry (VERIFIED): registered 1. 8. 2016, Tomaž Humar s.p. Their site says "6 let" and "10 let"; neither is used.

## Differences from the brief
None of substance. No FAQ section (backup A; the process section carries drying and what to prepare). The price list is a full section, not a small element, because it is the strongest proof.

## Ask the client
1. Are you the only person who works (so "pridem" vs "pridemo" and a named person)? 2. Is the price list current and final, with or without VAT? Minimum price, travel fee, which towns weekly? 3. Permission and newer before/after photos (originals, not collages), plus a photo of the machine/van. 4. Policy if a stain stays; insurance. 5. Facebook/Google review links; are the three quotes from there and may we quote them? 6. Opening hours, booking lead time in spring. 7. Rental terms and a deposit. 8. A vector logo.
