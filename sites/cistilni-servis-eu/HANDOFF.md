# HANDOFF: Čistilni servis Urbanija (slug `cistilni-servis-eu`, 2026-12-10)

State: built locally and checked, **not committed, not deployed**. `spletne sync-schema cistilni-servis-eu` is not run (needs admin credentials; sections `hero` (extra `proof` list), `lift`, `why`, `machine` are local schemas). Then commit with the lockfile.

## What is on the page (6 sections, 1920px: 4.8 screens)
1. **Hero** (816 px): "Stavbe čistimo od vhoda do strehe. Tudi tam, kamor lestev ne seže.", call + e-mail, real boom-lift photo with a level ruler, proof strip (avtodvigala / naročniki / vpis v register aprila 2018).
2. **Dvigalo** (wow, 957 px): see below.
3. **Za koga čistimo**: three cards: upravniki stavb (by frequency), podjetja in ustanove, po gradnji in prenovi.
4. **Zakaj Urbanija** (1026 px): 4 reasons from their own claims + photo + reference wall (22 logos, 2 rows; swipe row on mobile).
5. **Izposoja strojev**: Karcher rental with their 2020 prices, real sofa before/after, deep cleaning.
6. **Kontakt**: tel/mailto, address, DEFAULT 3 steps, registry facts. No form.

Header = logo + call button. Footer = line, tel, mail, Facebook link. Left out: košnja/obrezovanje dreves, consumables shop prices, own page for COVID disinfection (one row), US Embassy / Swarovski / McDonald's logos.

## Wow component: "Dvigalo" (`src/components/Lift.tsx`, `Facade.tsx`)
A drawn facade (garaža, pritličje, nadstropja, steklena fasada) with a work platform on a mast. Drag the platform, use arrow keys / Home / End (`role="slider"`, `aria-valuetext` = level), or pick a level on the left (tabs). Windows below the platform turn clean, above stay dusty (two stacked SVGs, CSS clip-path). Each of the 4 levels shows a real photo (crossfade), the company's own task list and frequency. Starts on the top level (avtodvigalo). Mobile: stage on top, panel below; only the platform has `touch-action: none`, page scroll works. No JS: top level is rendered. Reduced motion: no transitions, no idle nudge. Tested in the browser: drag 4 -> 3 -> 1, ArrowUp x2, tab click. No heights in metres anywhere (MISSING).

Design system "Fasada": concrete paper `#edeee6`, pine `#0b3a29` / `#11513a`, lime `#c2d934` (logo), glass blue `#0094da` (logo, only in the drawing), logo red `#d8212a` only on call buttons. Big Shoulders Display + Public Sans (OFL, from fontsource via jsDelivr, self-hosted in `src/fonts`). 45 degree cut corners from the logo ribbon, ruler ticks. No teal/navy/orange/plum/serif as in the other sites.

## Check output (real)
```
lint ok
pnpm typecheck: clean
pnpm build: compiled; routes / /_not-found /api/revalidate /gate /icon.png
spletne check cistilni-servis-eu --port 3296:
INFO  page-height: 4.8 screens at 1920px (5139px).
INFO  page-height-mobile: 10.2 screens at 390px.
check ok
```
Section heights at 1280: hero 816, lift 957, services 861, why 1026, machine 593, contact 680 (all < 1080). Screenshots at 1920, 1280, 390 viewed.

## MISSING (not on the page)
Years in business (registry date used only as "vpis aprila 2018") · staff, owner · certificates, insurance, training for work at height · lift types, working heights, rope access · service area (only the base Ljubljana is stated) · opening hours, response time · testimonials · current prices (cleaning prices were never published) · permission to show logos · real photos newer than 2020, team photos · vector logo.

## DEFAULT
The 3 steps in Contact ("Pokličite ali pišite / Skupaj pripravimo načrt / Čistimo po dogovoru"): built from their line "skupaj pripravimo načrt čiščenja". Step 3 adds their 24 h complaint line.

## Company CLAIMS to confirm
Avtodvigala for fasadna stekla and težko dostopne površine · all task lists and frequencies (their service pages: bloki, poslovni prostori 1x-7x tedensko, garaže 1-2x letno, žaluzije, apartmaji, razkuževanje, zaključna dela) · "načrt čiščenja skupaj" · "reklamacije do 24 ur" · "delo ne bo motilo delovnega procesa" · "profesionalni globinski stroji", "stroji za čiščenje in pometanje" · Karcher rental 29 / 49 / 100 € brez DDV (2020 prices, VAT rate not re-checked; is the rental still offered?) · reference logos (22 shown, list has 30+; Krka, Petrol, OMV, SPL, Aktiva upravljanje, SKG Upravnik, Tevis, OŠ Kolezija, OŠ Vrhovci, OŠ Dobrova, Viški vrtci, OOZ Ljubljana Moste-Polje, Keramika Gantar, Meditrina, Matica MB, Mikron Plus, 4WEB, Abraxas, Anderwald, Termin Informatika, Glotta Nova, Energa) · "več kot 30 naročnikov" is our count of files on their reference page. VERIFIED from registry: registered 16. 4. 2018, address, activity "splošno čiščenje stavb", d.o.o. name.
Our reading, not theirs: "Ena številka, en dogovor" (consequence of one provider); "Ni vam treba iskati še enega podjetja"; "Kjer lestev ne zadošča" (their "težko dostopnih površin"); "Stroj pomete" level text is from their wording plus the photo.

## Stock / images
Stock: **none**. AI images: none. Real photos (company's site, 2020, phone quality): hero (IMG-8079), lift levels (IMG-0191 garage, IMG-3262 shopfront, IMG-89871 glass building, IMG-8065 boom), why (IMG-8059), sofa before/after (kavc, kavc2, their own "Prej/Potem" labels and watermark visible), Karcher machines (640 px, soft; their own photo). Logo is their 350 px PNG (soft at 62 px height); favicon is their square crop. Reference logos are 66-499 px originals, shown small. Downloads: the local files match the server's content-length byte for byte (checked on the four large height photos) and all decode, so no re-download was needed.

## Reference-logo permission
Third-party trademarks shown only because the company shows them on its own site; permission is not documented. The page says "Z referenčnega seznama podjetja" and "Znaki pripadajo njihovim lastnikom". Ask which clients are current and may be shown; the US Embassy, Swarovski and McDonald's tiles are deliberately not used.

## Differences from the brief
- Logo wall has 22 logos, not 24 (two very small ones dropped; two wide ones span two columns).
- Before/after photos are shown whole side by side, not as a slider (they are landscape collages with their own labels).
- Price tiles use `h3` (28 px max rule: big numbers must be headings).
- `Pišite nam` uses `mailto:info@cistilni-servis.eu`; the second Gmail on CompanyWall is not used.

## Ask the client
1. Since when do you really operate (owner's start year), how many staff, who answers the phone? 2. Which lifts (own or hired), maximum working height, safety training and insurance? 3. Service area outside Ljubljana. 4. Which logos are current clients, per type, and may we show them; two or three written quotes. 5. Is the Karcher rental still offered and at what price; any cleaning price method (€/h, €/m2)? 6. Newer photos (blocks' stairwells, offices, team), a vector logo. 7. Still offering apartment turnover and grounds maintenance?
