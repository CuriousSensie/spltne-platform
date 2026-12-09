# HANDOFF: Čistilni servis Deluxe (2026-12-10)

State: built locally and checked, **not committed, not deployed**. After the partner's review: `spletne sync-schema deluxe` (not run: needs admin credentials; every section except meta/brand/contact/footer is a local schema), then commit with the lockfile.

## What is on the page (7 sections)
1. **Hero**: "Cena je na vidnem. Čistoča tudi." + call/e-mail + three proof facts + a plum house (the logo's gable) with four tilted price tags from their cenik. No photo (none is hero-grade), so the hero is graphic.
2. **Vaš račun** (wow, plum band with a gabled roofline edge): tabs Garniture in stoli · Vzmetnice · Preproge · Avto · Prostori in okna, a paper receipt that prints and totals.
3. **Prej in potem**: three real pairs (faucet, oven rack, toilet) in house-shaped frames + Stanka's line ("Kopalnica se spet sveti, vodni kamen odstranjen, prah pobrisan.").
4. **Kaj je pri nas drugače**: four rows "Namesto večjega podjetja / krpe / lastne čistilke / ribanja po selitvi".
5. **Najem stroja** (company-specific): Kärcher Puzzi 10/1 as a ticket (40 €/dan, varščina 150 €, čistilo 5 €/l, dostava 0,50 €/km, prevzem Lukovica or Kropa 111b) + a link back to the receipt.
6. **Mnenja**: FP Marketing (featured), Geotočka, The Hotel Ljubljana, Zinka, Nik, verbatim; the company's 12 business reference names as chips.
7. **Kontakt + kje smo**: tel/mailto only, address, Kropa pickup, registry facts.

Design system "Streha": ivory/linen, ink, deep plum, champagne gold, rose for italic emphasis only. Newsreader + Hanken Grotesk (self-hosted; Hanken copied from `sites/v-servis`, it is not in commex). Motifs: roofline edge, house frames, receipt zigzag, ticket perforation, sparkles, wave.

## Wow component: "Vaš račun" (`src/components/Receipt.tsx`, math in `src/lib/bill.ts`)
- Buttons only: − / + per line, −5 / +5 for m² lines (generalno čiščenje, okna, žaluzije, preproge). No `<input>`, no data leaves the page.
- Prices are text digits in `content.ts` (`bill.groups[].items[]`: price, priceMax for ranges, tiers for the carpet size bands), so the partner can change them in the admin. Ranges stay ranges (generalno 5-7 €/m²: "od 520 € do 540 €").
- Minimum: "Najnižji znesek računa za obisk na domu 60 €" is applied only when the sum is lower, with a printed explanation; amount is `bill.minimumAmount`. Rental is not on the receipt.
- Keyboard: tablist with arrow keys/Home/End; every button has an accessible name ("Dodaj: …", "Odvzemi: …"); total in `role="status"` (polite); the lines list is a focusable scroll region.
- Without JavaScript (and on the server render) the complete price list is shown as a readable table with the call button (section is 1068 px tall without JS). Reduced motion: no printing animation, no counting, no twinkle. Mobile: tabs scroll sideways, compact rows, sticky total bar linking to the receipt. Tested in the browser: totals (470 € then od 520 € do 540 €), minimum rule (one chair gives 60 €), arrow keys.

## Check output
```
lint ok
pnpm typecheck: clean
pnpm build: compiled; routes / /_not-found /api/revalidate /gate /icon.png
spletne check deluxe --port 3293:
INFO  page-height: 5.2 screens at 1920px (5654px).
INFO  page-height-mobile: 11.4 screens at 390px.
check ok
```
Section heights at 1280/1920: hero 701, bill 971, proof 892, why 866, rental 480, voices 1056, contact 537 (limit 1080; the receipt grows when lines are added, its lines area scrolls at 210 px). Screenshots checked by eye at 360, 390, 768, 1280, 1440 and 1920; no horizontal overflow at 360-1920.

## MISSING (not on the page)
Opening hours · service area/towns (only "Ljubljana and Domžale" derived from references) · response time · headcount (only the owner is named) · certificates (none exist) · insurance · product and machine brands used on jobs · process · VAT wording (registry: not a VAT payer; their cenik says nothing) · Google/Facebook reviews · photo of Alja, van, machine, finished rooms · more or newer before/after photos · rental terms beyond the cenik.

## DEFAULT
None shown. (A 3-step process is the unbuilt backup.)

## Stock vs real photos
- **Real:** 6 crops in `src/assets/jobs/` from their blog images (faucet pair from the "Kako odstraniti vodni kamen?" cover, title cut away; oven rack from their PREJ/POTEM collage, labels cut away; toilet photos 4 and 5 from the "Urinski in vodni kamen" post). Phone photos, 410-640 px source, shown up to about 300 px, not graded. Logo from their vector (rendered 720 px). Favicon: the roof from the logo, gold on plum.
- **Stock / generated / manufacturer images:** none.
- Toilet pair: photos 4 and 5 are clearly the same view; their post captions pair "1. in 2. slika", which show a different view. Confirm the pairing with Alja. The toilet shots are unappealing; the pair is the first to cut.

## Company CLAIMS to confirm
- "Profesionalna čistila in pripomočki" (their home page) · the 12 business reference names (permission; FP is shown as "FP Research d.o.o." from /reference, the testimonial says "FP Marketing agency") · the 5 testimonials shown, Stanka's included (permission; verbatim incl. typos/emoji; the year is the post date) · "Med našimi strankami so podjetja in domovi iz Ljubljane in Domžal" (derived from named references) · the whole cenik (updated 18. 9. 2026; shown as informativno) and the 60 € minimum · carpet steps read as "the whole area gets the rate of its size band" · generalno 5-7 €/m² includes the items the cenik lists · "od 2017" is the registry date (1. 7. 2017), not a company claim · "servis vodi lastnica Alja Filipovič" (legal name) · the Puzzi terms and "možen dolgoročen najem" (cenik).
- Statements in our voice that rest on general knowledge, not on a source: "z domačim čistilom se madež včasih le razmaže", "brez zaposlovanja, bolniških odsotnosti in nakupa čistil" (an outsourced service has none of these). Soften or drop if the partner prefers.

## Differences from the brief
- None from the brief. Not built: backups A (process) and B (FAQ). Hanken Grotesk came from `sites/v-servis`, not commex.
- Left out on purpose: podpora 24/7, EKO ČISTILA, /steam-cleaning/ claims, the 7 named household/public figures (and Nastja Kramer Pesek's testimonial because she is one of them), revenue, CompanyWall rating, bank data, the referral offer, the owner's personal Gmail, "brezplačno" anywhere.

## Ask the client
1. Is the cenik current, with or without VAT? Which area does the 60 € minimum cover, is there a travel fee? 2. Which towns do you serve, hours, how fast do you reply? 3. Permission for the testimonials, the business names and the before/after photos (and the photos' originals; a photo of the Puzzi in use, the van, you at work). 4. What happens if a stain stays; drying time; insurance. 5. Do you clean offices/apartments on a schedule (regular prices, not only the cenik)? 6. Is the machine rental still offered, how many machines, deposit rules? 7. Is 041 589 719 the right number (the old site prints it in two groupings)? 8. Do you want Facebook linked (it is in the footer)?
