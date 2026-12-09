# BRIEF: Čistilni servis Nubes (slug `nubes`)

Sources: `RESEARCH.md`, `POSITIONING.md`. Copy lives in `src/content.ts` (Slovenian, formal "vi"). Built 2026-12-10.

## Facts (RESEARCH.md)
070 456 661 · info@cistilniservis-nubes.si · Ljubljanska cesta 72, 1230 Domžale (+ PE Slovenska Bistrica, Ljubljanska cesta 40) · Tomaž Humar s.p., v registru od 1. 8. 2016 (0 zaposlenih, ni DDV zavezanec) · globinsko (ekstrakcijsko) čiščenje sedežnih garnitur, vzmetnic, preprog in vozil pri stranki doma; generalno čiščenje stanovanj drugo; najem Kärcher Puzzi 10/1 za 40 €/dan.
Strongest true things: real PREJ/POTEM photos of own jobs · full public price list · 3 real testimonials · work is done at the customer's place.

## Ideal customer and why Nubes beats the alternatives
A household or car owner with a stained sofa, mattress, carpet or seat. Alternatives: another firm (they come to you too, but often hide prices), "I'll do it myself" (a bad result is common), a general cleaner (wipes, has no extractor). Nubes answer: comes to you, price visible, result visible, and the honest DIY option (machine rental) next to it. Not sold: speed, team, "najboljši", certificates (none exist).

## Sections (7: 6 from the menu + 1 company-specific)
| # | Section | Why it earns its place |
|---|---|---|
| 1 | **Hero** with the before/after slider (wow) | Promise "Garnituro očistimo kar pri vas doma", 3 proof points, call, and the real photos right away. |
| 2 | **Cenik** (menu "Services") | The price list is their strongest differentiator and the buyer's first question ("koliko stane moja garnitura"). 6 receipt cards. |
| 3 | **Kako poteka** | Their real method + the drying time (top objection) + a time ruler (work 2-4 h vs drying 1-24 h). Answers "stranger at home". |
| 4 | **Mnenja** | 3 real quotes, verbatim, with the typos. |
| 5 | **Raje sami? Najem stroja** (company-specific) | Second product line; answers the DIY alternative honestly. |
| 6 | **Kdo smo in kje delamo** | Registry facts, two bases, the "po vsej Sloveniji" CLAIM (flagged), privacy line (CLAIM). |
| 7 | **Kontakt** | tel/mailto only. |

**Backups (not built):** A) FAQ (what to prepare, leather, what if a stain stays: needs the client's answers) B) "Vozila in avtobusi" (fleet pricing as its own section).
**Partner:** cross out one (the weakest is probably Kako poteka or Kdo smo; both can merge), promote a backup, or ask for one of your own choice.

## Look and wow: design system "Oblaček"
- **Idea:** the logo's cloud and confetti squares. Sections rise into each other with a cloud edge; confetti squares as bullets, number tiles and scatter; the price list as receipt cards with dotted leaders; a taped "sticker" quote.
- **Palette:** logo sky `#2a9fd6` · deep ocean `#0a5f8c` (text blue, process band) · warm ink `#14232c` · mist `#f2f9fd` / cloud `#e6f3fa` · confetti tangerine `#f28a2e` (only the call buttons and "potem"), grape `#7a5bc7`, leaf `#58b95f`, cocoa `#8b5a3c`.
- **Type:** Bricolage Grotesque (display, 700, highlighted `em`) + Atkinson Hyperlegible Next (text); self-hosted.
- **Differs from the others:** light sky, not navy; cloud scallops instead of arches/diagonals; ticket/receipt cards; orange call.
- **Wow: "Prej / Potem" reveal slider** in the hero. Six real jobs (grey corner sofa, armchair with pen marks, red 2-seater, dining chair, carpet runner, car rear seat), cropped out of the company's PREJ/POTEM collages with the baked-in labels cut away, colours untouched. Drag, tap, or arrow keys on the handle (role="slider"); one demo sweep when it scrolls into view (none with reduced motion); thumbnails pick the job. On mobile the frame is full width, the picker wraps, drag only moves horizontally so the page still scrolls.
- **Price list** is also compact on purpose: it answers the second question and is the "why not the others" proof.

## Copy
All final Slovenian text is in `src/content.ts`. Headline: **"Garnituro očistimo kar pri vas doma."** Testimonials and the hero sticker quote are verbatim (spelling and emoji as the company shows them; the sticker is the whole first two sentences of Meta S.'s quote).

## Images
- **Real (company's own):** 12 crops in `src/assets/jobs/` from 6 collages; logo (170 px JPEG, soft); favicon cloud cropped from the logo.
- **Manufacturer image (flagged):** `src/assets/puzzi.png`, Kärcher Puzzi 10/1 product shot from their rental page. Not their photo; captioned "fotografija proizvajalca".
- **Stock: none used.** The dark-sofa snapshot and the 526 px collages were left out (no clean crop / too small).

## MISSING / DEFAULT / CLAIM
- **MISSING (not on page):** opening hours, response time, Facebook/Google links and ratings, team beyond the owner, certificates, insurance, guarantee, travel fee, product and machine brands used on jobs, raw before/after originals, vector logo, VAT status of the prices.
- **DEFAULT:** step 1 "Pokličete" (their own text says the process starts with an ogled and agreeing wishes and price; the call is our wording). Steps 2-4 are their method, shortened.
- **CLAIM (their own site, confirm):** "Delujemo po vsej Sloveniji" · "pozorni na občutljive predmete in spoštujemo zasebnost" · 2-4 h / 2-5 h / drying 1-24 h · "enkrat letno" recommendation · "ob koncu vas pokličemo, da si ogledate rezultat" (general cleaning) · "Brez nakupa" (rental has no purchase; no terms shown) · the price list is "informativni".
- **Registry fact:** "od leta 2016" (their site says both "6 let" and "10 let"; neither is used).
