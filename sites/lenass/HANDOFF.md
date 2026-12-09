# HANDOFF: Lenass čistilni servis (built 2026-12-10)

State: built locally and checked, **not committed, not deployed**, `sync-schema` not run (needs admin credentials; run `spletne sync-schema lenass` after review, the editable fields are all new).

## What is on the page (6 sections)
1. **Hero**: "Čistimo ob uri, ki jo določite vi." + who we clean for (chips from their service pages) + call / e-mail, "V registru od 2013" stamp, three round real video frames (floor scrubber, entrance mat, glass facade) on a 24-tick ring with a green swoosh. Design-led, no stock.
2. **Ura čiščenja** (wow, dark band): see below.
3. **Storitve**: dnevno, generalno, globinsko čiščenje, task rows in their own wording.
4. **Delo**: 5 real tiles with plain captions (lobby carpet extractor, scale removal in toilets, car seat before/after, stairs, carpet dirty/clean zone), graded navy/cream.
5. **Zaupanje**: three points (izkušnje, termin po vaše, načrt po meri), the 3 real quotes verbatim (with year), 16 client names as text pills.
6. **Kontakt + kje delamo**: call / e-mail, address, Pon-Sob 8-18, area, DEFAULT 3 steps.

Design system "Dan in noč": warm paper "day" and navy "night" bands with curved horizon edges; circles and arcs from the logo swoosh; navy / logo blue / sky / leaf green (call buttons) / dusk amber (evening arc). Young Serif (single weight, emphasis = blue + green underline, no italic) + Albert Sans, self-hosted.

## Wow component: "Ura čiščenja" (`src/components/Dial.tsx`)
SVG 24-hour ring, noon at the top. Four arcs (dopoldne, popoldne, zvečer, dashed "izven delovnega časa") and a thin separate outer arc "Pokličite: pon-sob 8-18". Tap an arc or its button: a hand swings to it and a card says what a lokal / pisarna / trgovina needs then and what Lenass does (tasks only from their own pages). Real `<button aria-pressed>`s (no form inputs), arc taps for mouse/touch, all panels readable without JavaScript (`@media (scripting: none)` shows the full list), reduced motion removes the swing. Verified with Playwright: button and arc clicks switch the panel; no-JS list shows all four.
**Arc sizes (7-12, 12-17, 17-22, 22-7) are the usual parts of the day, not their schedule**; the page says "Loki so okvirni". Confirm real hours with the client.

## Check output
- `spletne lint lenass`: `lint ok`
- `pnpm typecheck`: clean; `pnpm build`: compiled, all routes listed
- `spletne check lenass --port 3295`:
  `INFO  page-height: 4.8 screens at 1920px (5140px).`
  `INFO  page-height-mobile: 10.6 screens at 390px.`
  `check ok`
- Section heights 1920/1280/390: 704/674/1048 (hero), 911/890/1366 (ura), 994/976/2115 (storitve), 941/923/1722 (delo), 868/855/1994 (zaupanje), 624/608/1071 (kontakt). Screenshots checked by eye at 1920, 1440, 1280 and 390.
- In `next dev` the overlay shows "2 Issues": those are the server-side `fetch failed` of the control plane (bad `CONTROL_PLANE_URL` in the local env, content falls back to defaults) and the 404 of the visit beacon in dev bypass. Not page errors.

## MISSING (not on the page)
Owner name/face, team size, real hours per daypart (evening, night, weekend), towns served, insurance, certificates, prices, equipment brands, newer testimonials, good photos of finished work, vector logo (their PNG is soft; the header logo is a crop of the 512px file).

## DEFAULT
The 3 steps in Kontakt (povejte, ponudba, čistimo po dogovoru): their site states no process.

## Photos: real vs stock
- **All real, no stock, no generated images.** Hero circles and Delo tiles are frames from their own videos (720px, soft, phone quality, shown small) and 2 stills from their globinsko page (carpet; car-seat collage, re-stitched without the white gap). Graded navy/cream. **Ask the client for OK**, and for better photos. One frame shows a person's legs (stairs) and a venue; the sanitarije frame has their own text overlay in the video, cropped out.
- Not used: the stock and AI-looking images of their site (incl. the contact image with a made-up phone number), client logos (tiny, permission unknown; names only).

## Company CLAIMS to confirm
"Ljubljana in okolica, po dogovoru tudi drugod po Sloveniji" · "več kot 10 let izkušenj" (registry supports: 27 Jun 2013, VERIFIED; the old "15 let" is NOT used) · cleaning "dopoldne, popoldne ali zvečer, tako da ne motimo delovnega procesa" · "načrt glede na velikost objekta, pogostost in zahteve" · all task lists (dnevno, generalno, globinsko, from their pages) · "globinsko po dogovoru tudi izven delovnega časa" · vzmetnice and avtomobilski sedeži (from their photo caption) · customers named (pisarne, lokali, trgovine, ordinacije, skladišča; hiše in stanovanja for generalno) · the 16 client names (read off their logo strip; Solist = "Urban Lounge Ljubljana" and a few others are my reading of the logos, permission unknown) · machine captions are from what the footage shows ("ekstrakcijski stroj", rotacijski stroj, drog za steklo).
Not used: "najboljši", "zagotovljeno najboljše cene", "certificirana oprema", the CompanyWall A+ (a 2022 credit rating, not a quality standard).
Hours "Pon-Sob 8-18" and address are VERIFIED on their site; legal name and registration date from AJPES/Bizi (via RESEARCH.md). "Sedež na južnem robu Ljubljane" is geography, please read once.

## Testimonials
Jasna (Casino Lev), Miha (Playa coctail bar, Soba 102 restavracija), Tomaž (Hard Core Club): **verbatim, typos kept** ("Lenas", "coctail", "kvaliteto,odnosom"). They date from **2016-17** (the page shows the year). Ask the client for newer ones and whether these clients are still theirs.

## Differences from the brief
None in the section list. Two small additions: the `Kontakt` section holds the where-we-work facts and the default steps (no separate area section); a "Čistimo za" chip row in the hero.

## Ask the client
1. Real hours: evening, night, early morning, weekends, Sundays. Is "Ura čiščenja" accurate?
2. Do Casino Lev, Playa/Soba 102, Hard Core Club still work with you? Newer quotes? OK to show the 16 client names (and logos)?
3. Real list of towns/parts of Ljubljana, travel limit ("drugod po Sloveniji" where?).
4. Own photos of team, machines and finished jobs (and OK for the ones shown).
5. Who keeps keys/alarm, same team each time, cover for sickness, liability insurance, what exactly is "certificirano".
6. Private customers too, or business only? Owner name for the contact line.

Slovenian copy has not had a native-speaker check yet.
