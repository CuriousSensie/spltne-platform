# BRIEF: Čistilni servis Deluxe (slug `deluxe`)

Sources: `RESEARCH.md` (wins over `POSITIONING.md` where they differ), `POSITIONING.md`. Copy lives in `src/content.ts` (Slovenian, formal "vi"). Built 2026-12-10.

## Facts (RESEARCH.md)
041 589 719 · info@cistilniservis-deluxe.si · Rimska ulica 2, Prevoje pri Šentvidu, 1225 Lukovica · Alja Filipovič s.p., v registru od 1. 7. 2017, ni DDV zavezanec · redno (tedensko, 14-dnevno, mesečno), generalno in globinsko čiščenje (sedeži, vzmetnice, preproge, avtosedeži) pri stranki · najem Kärcher Puzzi 10/1, 40 €/dan, prevzem Lukovica ali Kropa 111b.
Strongest true things: a real published price list (rare locally), real before/after photos, 11 real testimonials (prilagodljivi, zaupanja vredni, delovni proces ni moten), the honest machine rental next to the service.

## Ideal customer and why Deluxe beats the alternatives
Someone around Ljubljana/Domžale who wants the price first and has to trust the person in their home or office: a household with a stained sofa, mattress or carpet; a small office or a rental flat that needs a flexible cleaner. Alternatives and our answer: **bigger firm** (no prices before a quote; Deluxe publishes the list and is run by the owner), **doing it yourself** (rag and home cleaner vs professional products and a machine), **renting a machine yourself** (Deluxe rents it too, so it wins either way), **an own cleaner** (no hiring, sick leave, supplies). Not sold: scale, 24/7, certificates (none exist), "najcenejši", years of tradition.

## Sections (7: 6 from the menu + 1 company-specific)
| # | Section | Why it earns its place |
|---|---|---|
| 1 | **Hero** (design-led, no photo) | Promise "Cena je na vidnem. Čistoča tudi." and four price tags from their cenik in a plum house shape (the logo's gable). Call + e-mail. |
| 2 | **Vaš račun** (wow, replaces Services) | The buyer's first question is the price. Their list becomes a receipt the visitor builds with buttons. |
| 3 | **Prej in potem** (proof, menu "Our work") | Their only real photos: faucet, oven rack, toilet, in house-shaped frames, plus Stanka's line about the result. |
| 4 | **Kaj je pri nas drugače** (menu "About/why") | Answers "why not a bigger firm / a rag / an own cleaner" in four short rows. |
| 5 | **Najem stroja** (company-specific) | The most distinctive thing they have: Puzzi 10/1 rental drawn as a tear-off ticket; answers the DIY alternative honestly. |
| 6 | **Mnenja** (menu "Testimonials") | 5 of 11 real quotes, verbatim, plus the company's own business reference names (slim chips). |
| 7 | **Kontakt + kje smo** (menu "Where we work" + "Contact") | Merged: phone, e-mail, address, second pickup point (Kropa), registry facts. |

**Backups (not built):** A) *Kako poteka* (DEFAULT 3 steps: povejte, cena, čiščenje; their only real process is "ogled prostorov", so it stays out) B) *FAQ* (drying time, stains that stay, insurance: needs the client's answers).
**Partner:** cross out one (the weakest is probably "Kaj je pri nas drugače" or "Prej in potem" if the toilet pair feels too raw), promote a backup, or ask for one of your own choice.

## Look: design system "Streha" (roof)
- **Idea:** the logo's roof (two gables of different height, two windows, a chimney), the wave under it and four-point sparkles. Dark sections rise with a **gabled roofline edge**; photos sit in **house-shaped frames**; the price list is a **receipt** with a zigzag edge; the rental is a **ticket** with a perforation.
- **Palette** (logo is black only; the old logo was pink): warm ivory `#f8f3ea` and linen `#efe5d3` paper · ink `#1c1319` · deep plum `#2a1226` (a darkened nod to the old pink) · champagne gold `#e8c982` / `#c9a050` (gold-deep `#7a5612` for text on light) · rose `#9b3b5a` only for italic emphasis and "potem" frames.
- **Type:** Newsreader (display, italic emphasis) + Hanken Grotesk (text), self-hosted. Hanken is copied from `sites/v-servis` (it is not in commex).
- **Hero device:** typographic promise on the left, a plum house of four tilted price tags on the right (no good hero photo exists).
- **Differs from the others:** ivory + plum + gold (no blue, navy, teal or orange), serif display with italics, gabled edges and receipt/ticket shapes instead of arches, clouds or diagonals.

## Wow component: "Vaš račun" (section 2, assigned)
A paper receipt next to five tabs (Garniture in stoli · Vzmetnice · Preproge · Avto · Prostori in okna). Buttons only: − / + steppers per price line, −5 / +5 for m² lines. Lines print onto the receipt, the total counts up. Honest by construction: every price is from their cenik (updated 18. 9. 2026) and the page says "informativno"; ranges stay ranges (generalno 5-7 €/m² gives "od … do …"); the 60 € minimum is applied only as the cenik states it ("Minimalen znesek računa za obisk na domu je 60 eur") and the receipt says so. Rental is not on the receipt (it is not a home visit).
Keyboard: tabs with arrow keys, all buttons focusable, total in `role="status"`. Without JavaScript the whole price list is shown as a readable table. Reduced motion: no printing animation, total changes instantly. Mobile: tabs scroll sideways, compact rows, a sticky "Skupaj … Poglej račun" bar. No inputs, nothing leaves the page. Prices are editable in the admin as digits.

## Copy
Final Slovenian text is in `src/content.ts`. Headline: **"Cena je na vidnem. Čistoča tudi."** Testimonials are verbatim (typos, emoji, "CEO at FP Marketing agency" as on their page). "Brezplačno" appears nowhere ("informativni izračun" instead of their "brezplačni informativni izračun").

## Images
- **Real (company's own, from their blog posts):** 3 before/after pairs cropped from their collages (faucet: baked-in title cut away; oven rack: PREJ/POTEM labels cut away; toilet: photos 4 and 5 of their post, the same view). No colour grading, so the result is not faked. The photos are 500-900 px, shown up to about 300 px.
- **Stock / generated:** none. No photo of people, van or machine exists; the hero is graphic. The Puzzi manufacturer shot is not used.
- Logo from their vector, rendered to PNG (720 px); favicon = the roof in gold on plum.

## MISSING / DEFAULT / CLAIM
- **MISSING (not on the page):** opening hours, service area (towns), response time, headcount, certificates (none), insurance, product/machine brands used on jobs, process, VAT wording of the prices, newer or better photos, photo of Alja/van/machine, Google/Facebook reviews.
- **DEFAULT:** none shown (the 3-step process is a backup).
- **CLAIM (company's own, confirm):** "profesionalna čistila in pripomočki"; the 12 business references (names, permission); the 11 testimonials and their permission; "čiščenje izven dogovorjenih terminov" is only in a testimonial (no promise is made in our voice); "Med našimi strankami so podjetja in domovi iz Ljubljane in Domžal" (derived from the named references); cenik prices and the 60 € minimum (informativno); the carpet steps (7/6/5 €/m²) read as "the whole area gets the rate of its size band" (to confirm).
- **Left out on purpose:** "podpora 24/7", "EKO ČISTILA", anything from /steam-cleaning/, the 7 named household/public figures (also Nastja Kramer Pesek's testimonial, as she is one of them), revenue, CompanyWall rating, bank data, the referral offer ("brezplačno čiščenje"), the owner's personal Gmail.
