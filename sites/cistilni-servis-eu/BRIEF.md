# BRIEF: Čistilni servis Urbanija (slug `cistilni-servis-eu`)

Partner reviews this file only. Tags: V = verified (own site / registry), CLAIM = company's own statement (logged in HANDOFF), MISSING = left off the page.

## Facts
- ČISTILNI SERVIS URBANIJA d.o.o., Archinetova ulica 1, 1000 Ljubljana (V). Tel +386 41 403 110, info@cistilni-servis.eu (V). Facebook cistilniservis.urbanija (V, link only).
- In the court register since 16. 4. 2018 (V). Page may say "v sodnem registru od aprila 2018", never "z nami od 2018" or "dolgoletne izkušnje" (no number).
- Strongest true things: (1) fasadna stekla in okna z avtodvigali, with 5 real job photos (CLAIM + photos); (2) the whole building at one provider: bloki, pisarne, šole, garaže, po gradnji (CLAIM, 8 service pages); (3) a reference list of 30+ named clients incl. Krka, Petrol, OMV, SPL, three schools (CLAIM); (4) Karcher rental for DIY (CLAIM, 2020 prices).
- Ideal customer: Ljubljana property managers (upravniki) and the offices, schools and developers around a building.

## Sections (6 chosen, order = page order)
| # | Section | Why it earns its place |
|---|---|---|
| 1 | Hero | Who it is for + the height angle in 5 s; real boom-lift photo; call. Proof strip (avtodvigala, naročniki, register 2018). |
| 2 | **Wow: "Dvigalo"** (company-specific, menu 8) | The one thing small rivals cannot show: work at height plus the routine floors below. |
| 3 | Services, by customer (menu 2) | Upravniki / podjetja in ustanove / po gradnji, with their own task lists and frequencies. |
| 4 | Why us + references (menu 7 as band inside menu 8-style "why") | 4 provable reasons and a logo wall (22 of 30+ logos, company's claim). |
| 5 | Karcher rental + deep clean (menu 8, second business line) | Honest answer to the DIY alternative; real before/after sofa photos. |
| 6 | Contact + where we are (menu 4+6, DEFAULT 3 steps inside) | Tel/mail links, address, registry facts. No form. |

**Backups (2):** A) FAQ for upravniki (reklamacije 24 ur, sredstva, apartmaji, delo med poslovanjem). B) "Po gradnji" spotlight with the real post-construction photos (x-1, y, w-1).
**Partner:** cross out one; promote a backup if wanted. Left out on purpose: košnja/obrezovanje dreves (off-brand), COVID-era disinfection as its own page (one row in Services), prices of the consumables shop (2020).

## Look and wow
- **Design system "Fasada"**: paper = warm concrete `#edeee6`; pine `#0b3a29` / `#11513a` (logo green, darkened) as the dark surface; lime `#c2d934` (logo) as the marker colour; glass blue `#0094da` (logo) only inside the building drawing; logo red `#d8212a` only for the call button. Type: **Big Shoulders Display** (condensed, uppercase headings) + **Public Sans** (text), self-hosted. Shape: chamfered corners (45 degree cut) that echo the folded ribbon in the logo, and a vertical tick ruler (level marks, no metres). Different from every sites/* (no teal, navy, orange, plum, serif).
- **Hero idea**: split. Big condensed headline on concrete, a tall real photo (boom lift on a glass facade) with a tick ruler and a lime tag; pine proof strip under it.
- **Wow component "Dvigalo"** (section 2, `src/components/Lift.tsx`): a drawn facade elevation (garaža, pritličje, nadstropja, steklena fasada) with a work platform you drag (or arrow-key, or tap a level). Windows below the platform turn clean, above stay dusty. Four stops; each shows a real photo (garaža+stroj, izložba, steklena stavba, avtodvigalo), the company's own task list and frequency. No heights in metres (MISSING). Mobile: drawing on top, labels beside it, panel below; platform handle has `touch-action: none` only on itself so scrolling works. No JS: top stop shown. Reduced motion: no transitions, no bobbing hint.

## Copy (final Slovenian, becomes content.ts)
**Hero.** Eyebrow: Čistilni servis iz Ljubljane. H1: Stavbe čistimo od vhoda do strehe. *Tudi tam, kamor lestev ne seže.* Sub: Redno čiščenje stopnišč, pisarn in šol ter fasadna stekla z avtodvigali: vse pri enem izvajalcu. Za upravnike stavb, podjetja in ustanove. Buttons: Pokličite 041 403 110 / Pišite nam. Proof: Avtodvigala (Fasadna stekla in težko dostopne površine) · Naročniki (Krka, Petrol, OMV, SPL in šole z njihovega seznama) · Sodni register (Vpis aprila 2018).
**Dvigalo.** Eyebrow: Cela stavba, en izvajalec. H2: Povlecite dvigalo od *garaže do fasade*. Intro: Izberite višino in poglejte, kaj na njej opravimo ter kako pogosto. Stops (bottom to top):
1. *Garaža*: Garaže, boksi in dovozi. Stroji za čiščenje in pometanje; priporočamo enkrat do dvakrat letno.
2. *Vhod in pritličje*: Vhodi, stopnišča, izložbe. Pometanje vhodov, stopnišč, hodnikov in dvigal; mokro brisanje tal; steklene površine vrat; izložbe. Dnevno, tedensko, mesečno ali generalno.
3. *Nadstropja*: Pisarne in skupni prostori. Naše delo vašega delovnega procesa ne bo motilo. Dnevno (1x do 7x tedensko), tedensko (mize, telefoni, računalniki, svetila, vrata), mesečno (radiatorji, omare, koši, stoli in fotelji).
4. *Fasada*: Fasadna stekla in okna na višini. Z različnimi avtodvigali, kjer lestev ne zadošča; po dogovoru.
**Services.** H2: Čistimo za *upravnike, podjetja in lastnike*. Intro: Vrsto in pogostost čiščenja prilagodimo stavbi. Načrt čiščenja pripravimo skupaj z vami ali vam ga predlagamo mi. Groups: Upravniki stavb · Podjetja in ustanove · Po gradnji in prenovi (rows in content.ts, all from their service pages).
**Why.** H2: Eno podjetje za *celo stavbo*. Points: Načrt čiščenja skupaj · Višina brez dodatnega izvajalca · Reklamacije do 24 ur (their footer line) · Stroji za velike površine. Reference label: Z referenčnega seznama podjetja (več kot 30 naročnikov).
**Karcher.** H2: Raje sami? *Posodimo vam stroj.* Karcher globinski sesalec s čistilom: dan 29 €, vikend 49 €, teden 100 €, brez DDV (2020 prices, CLAIM, confirm). Before/after leather sofa photos.
**Contact.** H2: Povejte, kaj čistimo, *in dogovorimo načrt.* DEFAULT steps: Pokličite ali pišite · Skupaj pripravimo načrt · Čistimo po dogovoru. Where: sedež Ljubljana, družba d.o.o., v registru od 16. 4. 2018, dejavnost splošno čiščenje stavb. Service area is MISSING and stays off the page.

## Images
- Real, from the company's site (2020 phone photos): hero-lift (IMG-8079, boom on McDonald's-type glass facade), lift-facade (IMG-8065), boom-wide (IMG-8059), garage (IMG-0191, van + scrubber), shopfront (IMG-3262), floors-glass (IMG-89871), sofa before/after (kavc, kavc2), karcher machines. Logo 350 px PNG (soft, ask for vector). Downloads checked: local files match the server's content-length byte for byte, all decode.
- Stock: none. AI images: none. Left out: all `stock-on-site/` files; US Embassy, Swarovski, McDonald's logos (sensitive, not shown until confirmed).

## MISSING / DEFAULT / CLAIM
- MISSING: years in business, staff, owner, certificates, insurance, lift types and heights, service area, hours, response time, testimonials, current prices, permission for logos.
- DEFAULT: 3-step process in Contact.
- CLAIM: everything about services, avtodvigala, reference logos, 24 h complaints, Karcher prices, "pripravimo načrt skupaj", values.
