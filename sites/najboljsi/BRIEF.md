# BRIEF: NČS, najboljši čistilni servis d.o.o. (slug `najboljsi`)

Sources: `RESEARCH.md`, `POSITIONING.md`. Final Slovenian copy lives in `src/content.ts` (one source of truth, formal "vi").

## Facts
- Phone **040 898 798** (their site; the van photo prints 030 325 355: conflict, flagged). **E-mail: none confirmed on any marketing page**, so no e-mail button (phone only).
- Zgornje Bitnje 246, 4209 Žabnica (občina Kranj). In the court register since **13. 10. 2023**, 2 employees (registry). Main activity: splošno čiščenje stavb.
- Services (their claims): redna, generalna, zunanje površine (visokotlačno, tlakovci, fasade), specialna (višina, sončni paneli, obnova tal / premazi, po gradnji).
- Strongest true things: a specialist mix on one van (the lettering says so), **7 real before/after pairs + 9 real work photos**, registry date, 5 dated omisli.si reviews (all 5,0).
- **Not used:** "4 leta", "200+ strank", "1000+ čiščenj letno" (unsupported/inconsistent), "najboljši" as a claim, certificates (none exist), "ena ekipa", prices, hours, "hiter odziv" (their own form says 3 working days).

## Who it is for
A business or homeowner around Kranj with a job that needs **equipment, height or floor know-how**: solar plant, facade, industrial floor, handover after building, paving. They fear damage and a no-show, and they compare "an ordinary cleaner" and doing it themselves. NČS cannot win on price, scale or certificates, so the page sells **specialist range plus proof you can check**. The name "najboljši" is shown only as the logo and in the footer; headings use "NČS".

## Sections (6 chosen)
| # | Section | Why it earns its place |
|---|---|---|
| 1 | **Hero** | "Čistimo od strehe do tal." (their own phrase), real van photo, proof strip (od 2023 / 5 ocen / 7 primerov), one action: call. |
| 2 | **Kje vse čistimo** (wow, replaces Services) | Their whole range as a walk down a building section; real before/after pairs where real photos exist. |
| 3 | **Zakaj NČS** | 4 pillars (why not an ordinary cleaner), the 5 reviews verbatim, a strip of real work photos. Replaces "najboljši" with proof. |
| 4 | **Kje delamo** (about) | Zgornje Bitnje, registry date, the "five friends" story (claim), kindergarten photo. |
| 5 | **FAQ** (4) | What to say on the phone, panels vs pressure, shutdown windows, what "generalno" covers. New information only. |
| 6 | **Kontakt** | Phone, address, "what to tell us" chips (from their own inquiry text). No form, no e-mail (missing). |

**Backups:** A) *Kako poteka* (3 default steps; the inquiry inputs are already in Kontakt) B) *Pred in po* as its own wall (currently inside the wow section).
**Partner:** cross out one, promote a backup, or ask for "one of your own choice". Decide on the **omisli.si reviews** (third party, initials only; you said none were found on their own pages): they are in "Zakaj NČS" and the hero strip, easy to cut.

## Look: design system "Kapljica"
- **Idea:** the logo's teal drip bar and sparkle, plus a cleaning-trade technical drawing (a building cross-section on a blueprint grid). Sections hang drips into the next one, like the logo.
- **Palette:** logo teal `#5A9FAB` · deep teal `#2C6B78` (text on light) · petrol ink `#0B2830` · foam `#F2F8F8` / mist `#DCEBED` · floor-machine orange `#F28A24` (only for calls and the active stop; taken from their orange machine and yellow floor markings, so it is theirs, not a decoration).
- **Type:** Archivo (display, width axis: 118-125% wide for headings and small caps labels) + Schibsted Grotesk (text), self-hosted.
- **Shapes:** pill-ended drips, 4-point sparkle bullets, 18px radius cards, hairline drawing lines. Different from suprima (serif, navy, arches), pacom, commex, blisc-pro, klingroup, v-servis.
- **Hero:** left promise + proof strip + call; right the real van photo hung under a teal drip bar (the logo, literally), a card listing what is printed on the van, a small real floor-machine photo.

## Wow component: "Kje vse čistimo" (Od strehe do tal)
A drawn building cross-section on a blueprint grid with 5 numbered stops: **roof and panels, facade at height, interior, industrial floor, paving**. A plumb marker descends to the chosen stop; the right panel shows their own wording for that place and the evidence. Stops 3-5 carry a **drag/keyboard before/after slider** with all **7 real pairs** (split from their composites, never retouched or graded); stops 1-2 have no real photo, so they show a **drawn illustration labelled "Ilustracija"**, never stock.
**Why this and not the slider alone:** the explorer alone would be 2 of 5 stops without proof; the slider alone shows only floors and hides the specialist range (height, solar) which is what separates NČS from an office cleaner. The hybrid shows the range *and* proves it where proof exists. On mobile the drawing is replaced by a numbered stop strip; the panel and sliders are unchanged. Reduced motion: no marker animation; no JavaScript: all stops are readable server-side (first stop open).

## Copy
See `src/content.ts`. Hero: **"Čistimo od strehe do tal."** Why-us heading: **"Delo, ki ga lahko preverite."** Reviews are quoted verbatim with the names as published.

## Images
- **Real (used):** van (`22.2` crop), 7 before/after pairs split into 14 files, kindergarten floor machine, orange machine with foam, scraper detail, coating application, warehouse floor, logo wordmark and star.
- **Real, not used:** 22.1 van (small), ncs-2, ncs-7/8 (duplicates of ncs-6 scene), ncs-12.
- **Stock: none.** The 72 stock/edited files on their site are not used. No AI images.
- Photos are phone-quality; only the hero/work photos get a light CSS grade, before/after pairs are untouched.

## MISSING / DEFAULT / CLAIM
- **MISSING:** e-mail, which phone is current, owner/team names and faces, towns served, hours, response time, certificates, insurance and height-work training, references' permission, real facade/height/solar photos, vector logo.
- **DEFAULT:** none shown (the 3-step process is a backup).
- **CLAIM (their site, confirm):** all service wording, "po vsej Sloveniji", "pet prijateljev, družinski člani, mlada ekipa", "tlak prilagodimo materialu", "varne, neagresivne metode", "pregled z dronom", "med zaustavitvami", that the before/after and work photos are their own jobs (kindergarten, parquet and hall pairs are labelled by job type only; the client "Raycap" is not named). Reference logos (Inea, Raycap, Lesnina MG oprema) are **not shown**: no names/permissions.
