# Pacom: research file

Researched 2026-12-02. Status labels: **VERIFIED** (seen in a primary source, URL given), **UNVERIFIED** (single weak source, derived, or not seen). The build agent must treat UNVERIFIED items as "do not state" unless the master prompt explicitly allows them with a flag.

## 0. Method and a limit on the live-site audit

- The live site `https://pacom.si` / `https://www.pacom.si` answers every automated request (curl and headless Chromium) with a LiteSpeed "Bot Verification / Verifying that you are not a robot" reCAPTCHA interstitial (2026-12-02, repeated with a 15 s wait). I did not try to defeat it. Consequence: the live HTML was read from the **Internet Archive snapshot of 2026-05-14** (latest available, plus snapshots from 2025-02, 2023-03, 2019-08, 2010-04) and images were fetched directly from `pacom.si/wp-content/uploads/` (served without the check). The archive replay had no CSS, so the visual design of the current site could not be screenshotted; the audit below is of structure, copy and markup.
- Search tooling (WebSearch) only returns US-indexed results; Slovenian directories were fetched directly.
- Not reachable or not usable: Facebook page (login wall, only the title "Pacom čistilni servis | Novo Mesto" returned), LinkedIn, Google Business profile, AJPES/e-Bonitete (paywalled), mojedelo/optius (no Pacom listing found), public procurement (not a typical bidder; nothing found).

## 1. Verified identity

| Fact | Value | Status and source |
|---|---|---|
| Legal name | **PACOM d.o.o.** (long form shown by Bizi as "PACOM trgovina in storitve Novo mesto d.o.o.") | VERIFIED. https://www.bizi.si/PACOM-D-O-O/ and https://www.companywall.si/podjetje/pacom-doo/MM1bWJ8R (2026-12-02); the company's own site and privacy page say "Pacom d.o.o." |
| Brand on site | Pacom, "Čistilni servis Pacom" | VERIFIED. https://pacom.si/ (archive 2026-05-14), og:site_name |
| Registered office | Cankarjeva ulica 9, 8000 Novo mesto | VERIFIED. Bizi, Companywall, own site footer |
| Business unit | PE Šmihel 20, Novo mesto (MŠ 5439752001) | VERIFIED. Bizi https://www.bizi.si/PACOM-D-O-O/poslovne-enote/ ; own footer lists "PE Šmihel 20" |
| Matična št. | 5439752000 | VERIFIED. Bizi; own privacy page https://pacom.si/politika-varovanja-podatkov/ |
| ID za DDV | SI74443151 (VAT payer) | VERIFIED. Bizi; own privacy page |
| Registered | 17.12.1990 (datum vpisa) | VERIFIED. Bizi, Companywall. Own earlier site: badge "since 1990" and the line "Zaupanje naših strank gradimo že od leta 1990" (archive 2023-03-24) |
| Current claim of age | "že 30 let", "30-letne izkušnje", "več kot 30 let" | VERIFIED as the company's own wording. https://pacom.si/ , https://pacom.si/ciscenje-novogradenj/ (archive 2026-05-14). Note 1990 to 2026 is 36 years: the "30" is a round number |
| Activity (SKD) | 81.210 Splošno čiščenje stavb | VERIFIED. Companywall. Bizi shows only "TSmedia: Čiščenje" |
| Legal-representative role | Direktor (name not published here; see §6, sensitive) | VERIFIED role. Companywall |
| Website | https://www.pacom.si (canonical https://pacom.si/) | VERIFIED |
| Phone on site | **051 421 837** (named "ga. Sabina Pavlin") | VERIFIED. Own site 2026-05 and 2025-02 (kontakt page, archive 2023) |
| Email on site | **info@pacom.si** | VERIFIED. Own site and privacy page |
| Other phone/email in directories | 0590 45096 / 0590 33587 (Bizi, old); 073378691 (Companywall); pacomnm@gmail.com (Bizi, Companywall) | Directory data, older. Own 2019 site: Tel 0590 45 096, GSM 041 630 921, GSM 051 421 837. Do NOT use any of these on the page; ask the client |
| Facebook | https://www.facebook.com/PACOMcistilniservis/ | VERIFIED link on own site (current); older page `PACOM-Trgovina-in-Storitve-NOVO-MESTO-doo-598877206865963` on 2023 site |
| Previous address | Foersterjeva 10, 8000 Novo mesto | VERIFIED on archive 2010 site; irrelevant now |
| Size | 22.49 employees (2025, average) | VERIFIED (data aggregator). Companywall; matches the partner's note "22 employees". The company's own site does not state a headcount |
| Revenue | total income 2023: 844,495.41; 2024: 867,500.90; **2025: 901,561.57** (EUR presumed) | VERIFIED (aggregator). Companywall. Matches partner's "900k€". Net profit 2023 25,087.51; 2024 4,684.53; 2025 23,526.22. Never publish on the page |
| Credit rating | A+ 2026 (Companywall text) / "A" graphic; Companywall "boniteta odličnosti" badge 2022 on own site | VERIFIED as listed; do NOT show (third-party, dated) |
| Memberships (own site) | BNI Situla (https://bni-slovenia.com/central-region-situla/sl/index), OOZ Novo mesto ("ponosni dolgoletni član", https://ooz-novomesto.si/) | VERIFIED on own site footer |
| Certifications (ISO etc.) | none found | UNVERIFIED: do not claim any |
| Hours | not published | not available |

**Verdict: the partner's note is right and the note sits in a cleaning list for a reason.** Pacom is a cleaning service (SKD 81.210), Novo mesto, about 22 staff, about EUR 0.9M turnover. Not to be confused with PACOM Systems (Australian security), Pacom Ltd (other) or Pharmacom d.o.o. (Ljubljana).

## 2. What Pacom sells (verified, all from the live pages, archive 2026-05-14 unless noted)

Navigation of the live site: ČIŠČENJE OBJEKTOV (Čiščenje poslovnih prostorov, Čiščenje stanovanj, Čiščenje novogradenj, Čiščenje stopnišč) · GENERALNO ČIŠČENJE · REDNO ČIŠČENJE · REFERENCE · O NAS · FAQ · KONTAKT. Header carries 051 421 837. Home hero: "Pacom čistilni servis Novo mesto / Vaš zanesljiv partner na področju čiščenja prostorov – že 30 let!". Two big CTAs: "Čiščenje na domu" and "Čiščenje poslovnih prostorov" ("Želim ponudbo").

- **Redno čiščenje** (https://pacom.si/redno-ciscenje/): frequency and scope adapted to needs: dnevno, večkrat tedensko, mesečno; for business and private premises; staff trained and adapt to the client's schedule.
- **Generalno čiščenje** (https://pacom.si/generalno-ciscenje/): "enkratno po dogovoru na željo stranke", also after beljenje, renovation of bathrooms, renovation of business premises, new builds. Checklist: ometanje pajčevine; temeljito čiščenje pohištva in delovnih površin; čiščenje vrat, stikal, vtičnic in parapetnih kanalov; čiščenje stenske keramike; sanitarne opreme; talnih površin.
- **Čiščenje poslovnih prostorov** (https://pacom.si/ciscenje-poslovnih-prostorov/): "Strokovno. Natančno. Hitro."; individual approach with a personal meeting first; **no flat rate, everything paid by actual work done**; full discretion and transparency; advice on cost-optimal cleaning and on keeping surfaces durable. Form lists use of premises: pisarna, trgovina, storitvena dejavnost, skladišče; floors (parket/laminat, keramika/vinil, itison/tkanine); glass (okna, steklene stene pisarn, pregradne stene, vrata); frequency (dnevno, tedensko, mesečno, generalno 1-2 letno).
- **Čiščenje stopnišč** (https://pacom.si/ciscenje-stopnisc/): multi-dwelling buildings, business buildings and car parks, mostly once a week; floor types met: teraco (older, washed and swept weekly), vinas plošče (floors regularly scrubbed and coated), keramika.
- **Čiščenje stanovanj** (https://pacom.si/ciscenje-stanovanj/): household cleaning in Dolenjska and Posavje "že nekar let"; process in 5 steps (inquiry, offer, check of the home, appointment with the named worker, "vpisni list" of what was done); "Tradicija in družinsko podjetje"; natural cleaners; "že vrsto let skrbimo tudi za čiste prostore bolnišnice" (VERIFIED as a claim on own site; hospital not named: do not name one); payment terms.
- **Čiščenje novogradenj** (https://pacom.si/ciscenje-novogradenj/): after builders and adaptations, "od tal do stropa, od stopnišča do pohištva", companies and private clients; "več kot 30 let izkušenj".
- Older offer (2010-2019 sites): "pomoč v gospodinjstvu" (deep cleaning of sofa, carpets, ironing). Not in the 2026 menu; photos of it remain in the media library.
- **Working process** (home page and /o-nas/): 1 Pogovor in svetovanje, 2 Ogled na terenu, 3 Načrtovanje dela, 4 Izvedba del, 5 Skrb za vzdrževanje.
- **Operating facts from FAQ** (https://pacom.si/faq/): client need not be present (keys or let-in, called back before locking up); the same cleaner when possible, at least 3 workers know each home; payment: worker records work and time in a **delovni nalog**, client checks and signs, invoice with **15-day** payment term; always paid by actual work, not flat; time of cleaning adapted to client incl. out of hours; staff employed for indefinite term, new staff work alongside an experienced colleague before going alone; staff trained and re-trained; textile floor covering: office once a year, home every 2-3 years; parquet re-coating advice. The FAQ also contains DIY tips (leather sofa, limescale, shower), which are off-message for a B2B quote request.
- **Claims** on own site: "850+ zadovoljnih naročnikov & srečnih strank" (company-stated, cannot be verified; the same static figure was on the 2023 site); "nekateri sodelujejo z nami že več kot 20 let"; mission "dolgoročno partnerstvo ... zaposleni se dobro počutijo, se izobražujejo in so pošteno plačani"; vision "najboljši čistilni servis v jugovzhodni Sloveniji".
- **Region**: Dolenjska and Posavje (households), "jugovzhodna Slovenija" (vision). Testimonials from Novo mesto and Trebnje.

## 3. References and testimonials (all on own site, https://pacom.si/mnenja-in-reference/)

Client logos shown: Acer (Acer Novo mesto d.o.o.), DS Smith, LON, Malkom, Diagnostični center Bled, Škerlj (odvetniška pisarna, d.o.o.), Zarja (Novo mesto). Logo files in `research/assets/references/`.

Testimonials, verbatim (copy as given, attribution as given):
1. "S podjetjem Pacom sodelujemo že od vsega začetka našega delovanja – skoraj 30 let. V vsem tem času so se vedno izkazali kot zaupanja vredni, strokovni in kvalitetni partnerji. Vemo, da se lahko vedno zanesemo na njih, saj so se znali tudi v izjemnih situacijah prilagoditi našim potrebam s fleksibilnostjo in prijaznostjo. Lahko rečem, da so zaradi njih naši prostori prijetno delovno okolje za vse zaposlene." (Suzana S., Acer Novo mesto d.o.o.)
2. "Zelo prijazen odnos. Všeč mi je, da vam lahko popolnoma zaupam, da se držite dogovorov in da je vse tako čisto. Sem prefekcionist in res še nikoli nisem bila tako zadovoljna s čistilnimi storitvami na domu." (Martina S., Trebnje)
3. "Pacom že 7 let skrbi za čistočo naših poslovnih prostorov, ki jo opazijo tudi naši tuji partnerji. Vedno omenjajo kako čisto je pri nas. Visok nivo strokovnosti in zaupanja sta pa še pika na i." (Simon P., laboratorijska oprema)

Employee voices on /o-nas/: Sabina Pavlin (organizatorka dela; "zaposlena od leta 1995 ... od leta 1997 redno ... začela kot delavka - čistilka na terenu"), Anka ("zaposlena že od leta 2005"). Both are named by the company itself and Sabina Pavlin is the named phone contact. Names and roles are published business information; keep them to what the site publishes.

## 4. Archived versions

Wayback CDX (`pacom.si`, monthly collapse): 146 captures, 2009-05-20 to 2026-05-14.

| Era | What it was | Source |
|---|---|---|
| 2009-2012 | Joomla; menu Domov, O nas, Osnovni podatki, Kje smo, Storitve (redno, generalno, novogradnje, pomoč v gospodinjstvu), Povpraševanje, Galerija, Nasveti. Address Foersterjeva 10; phones 0590 45 096, 041 630 921, 051 421 837. "Smo čistilni servis z dolgoletno tradicijo iz Novega mesta. Naša strast je čiščenje!" Built by Neting | http://web.archive.org/web/20100418172238/http://www.pacom.si/ |
| 2016-2019 | WordPress "Pinboard"-style theme; lavender header and nav (#AB9ABF), big "pacom d.o.o." wordmark, bull mascot beside, 3-column dark footer | http://web.archive.org/web/20190825080106/http://www.pacom.si/ (screenshotted: clean, simple, brand-lilac, dated) |
| 2020-2023 | Consultix (RadiantThemes) demo-based site, EU "vavčer za digitalni marketing" notice, built by DEMAR; logo in footer links to the theme demo `themes.radiantthemes.com/consultix/demo-eight/home/` (defect) | https://web.archive.org/web/20230602121603/https://pacom.si/ |
| 2023-03 | "Since 1990" badge, "850+" counter, "Ali ste vedeli? ... 25.000 bakterij na kvadratni centimeter" fact, 4-step concept | https://web.archive.org/web/20230324125936/https://pacom.si/ |
| 2023-2026 | Current build: WordPress 6.9, theme The7 (dt-the7) + WPBakery + Slider Revolution 6.7, Yoast, Contact Form 7, Popup Maker, MonsterInsights (GA4 G-XHP5L89G06), Meta Pixel, CookieYes, Google Fonts (Open Sans, Roboto) from a CDN; credit "Izdelava: Starkmat". 5-step process, 6 services, testimonials | https://web.archive.org/web/20260514074135/https://pacom.si/ |

Recoverable copy and imagery worth reusing: the "delovni nalog / vpisni list" accountability story, the five steps, the FAQ about keys/same worker/payment, and the photos in `research/assets/photos/`. Not worth reusing: the "bakterije na telefonu" fact (unsourced), "Pacom je eno redkih podjetij ..." superlatives, "Prijazna ponudba ... smo Pacom najboljša izbira".

## 5. Current-site audit (structure, copy, markup; from archive 2026-05-14)

Defects found:
1. **Bot-verification interstitial** on every request from non-browser clients (HTTP 200 with "Verifying that you are not a robot"): crawlers and link-preview bots get no content. (Seen 2026-12-02; unverified whether real browsers pass silently.)
2. **Heavy, dated stack**: WordPress + The7 + WPBakery + Slider Revolution + 8 plugins; the home page is two nav copies (desktop + mobile) plus popups; a rendered desktop archive screenshot was about 29,000-31,000 px tall (without CSS, so this is only a hint of the amount of content).
3. **Tracking before consent concerns**: GA4, Meta Pixel and CookieYes load third-party scripts; Google Fonts loaded from Google's CDN (GDPR-sensitive in the EU).
4. **Memorial notice** occupying the home-page hero since Jan 2026 (see §6): the site has no hero for services at present.
5. **Three-and-a-half competing calls to action** ("Čiščenje na domu / poslovnih prostorov / Pošlji povpraševanje / Kontaktirajte nas") and two long hidden popup forms (home cleaning asks about pets, floors, glass; business form asks for tax number) opened by buttons.
6. **Address presented ambiguously**: footer reads "Pacom d.o.o. / Cankarjeva ulica 9 / PE Šmihel 20 / 8000 Novo mesto", which makes Šmihel look like part of the street.
7. **Off-message FAQ**: it explains how to clean a leather sofa, limescale and shower deposits (DIY tips) instead of answering a buyer's questions; the useful B2B answers (keys, same worker, payment) sit between them.
8. **Boasting superlatives and non-sequiturs** in the values block: "Vedno, ko primerjamo kakovost storitev in ceno, smo Pacom najboljša izbira", "najljubšo izbiro čistilnih servisov v Sloveniji", "Pacom - celovita rešitev"; grammar slip in /o-nas/: "vse večje naročil čiščenja na domovih".
9. **Outdated or third-party badges**: "Boniteta odličnosti 2022" graphic from Company Wall; 2020 EU voucher notice on earlier version.
10. **Missing business-grade proof**: no hours, no named contact other than a parenthetical "(ga. Sabina Pavlin)", the current /kontakt/ page could not be retrieved from the archive (only the bot page was stored), references are 7 logos with no context, testimonials credited by first name and initial only.
11. **Logo in a poor state**: only low-resolution PNGs (best 300x259) are published; the live site uses a 100x86 PNG in the header.
12. Archive replay shows literal "null" text beside the service icons (lazy-loaded SVG icon heading text); unconfirmed on the live site.
13. **Address of the old 2023 contact page logo links to a theme demo site** (RadiantThemes), a leftover.
14. Inconsistent phone numbers across directories (0590 45096, 073378691, 051 421 837).

What the current site does well (keep): the 051 421 837 number on every page; "Kar se dogovorimo, to velja"; the transparent payment-by-actual-work and signed delovni nalog; the five-step method; named references and real testimonials; real photography of real staff in uniform; consistent lilac/blue brand colours; honest FAQ about keys and substitutes; 36 years of history.

## 6. Sensitive: the director has died (decision for the partner)

The home page carries (archive 2026-05-14): "Z žalostjo sporočamo, da nas je po težki bolezni zapustila Martinka Picelj, direktorica podjetja Pacom ... Pogreb bo v četrtek, 12.2.2026 ..." and a graphic `2026/01/Objava-Martinka-3.png`. The 2024-12 media library also holds portraits of her and the old FAQ/about copy quotes her ("Naše stranke ne izgubljajo časa in skrbi glede čiščenja, saj za to poskrbimo mi – Pacom." attributed to her as direktorica).

Implications written into the master prompt:
- The preview never names her, shows her portrait, or attributes a quote to her. The preview does not carry a memorial banner (that is the family's/company's decision).
- The partner should know before contact: the company is about 10 months into a leadership transition; outreach tone must be sober and unhurried. Who currently runs the company is UNVERIFIED (Companywall still lists "Direktor"). The page therefore speaks as "Pacom" in plural voice, with no director quote or name.
- The group photos from Dec 2024 (taken before she died) may include her; the client must choose which photo to show.
- Open question: does the client want a sentence of remembrance in the new site, and in what form.

## 7. Competitors and references

### Slovenian (sampled 2026-12-02 via fetch)

| Site | What it is | Notes: steal / avoid |
|---|---|---|
| https://www.cleaning.si/ Cleaning d.o.o. (Ljubljana) | National operator; hero "ČISTILCI, VREDNI ZAUPANJA"; ISO 9001/14001 badges, "35 let", "300 čistilcev", "1.823 zadovoljnih strank", team leader reachable 16 h/day | Steal: call button + "Zahtevaj ponudbo" repeated; business-premises nav by building type. Avoid: contradictory claims in the same site (35 years vs "15 let"), badge soup |
| https://www.klingroup.si/ Klingroup (Koroška) | Family firm, hero "DNEVNO ČIŠČENJE", free "ogled", references as plain names | Steal: free site visit as the main promise. Avoid: stock imagery, broken links |
| https://www.demanatim.si/ Demanatim d.o.o. (Novo mesto) | Industrial and business cleaning, post-construction; hero "Praktično vse"; "579+ opravljenih storitev, 230+ strank, 20+ let"; references DS Smith, Krka, Makro 5, Preis Sevnica, CGP and others | Direct local competitor and shares a client with Pacom (DS Smith). Steal: industrial references as a text list. Avoid: counters-as-proof |
| https://www.danteservis.si/ Dante Servis (Ljubljana) | 14 services, "100% garancija zadovoljstva", free quote, reply promise, before/after slider, hero with a worker 30 m up | Steal: concrete service list and area list. Avoid: counters showing "0+" and "0%" (placeholder bugs), two contradictory response times |
| https://veckotcistilniservis.si/ Več kot čistilni servis (Ljubljana) | Sole trader, business premises, eco campaigns, before/after photos | Steal: plain, honest structure. Avoid: stock photos, thin design |
| https://www.vsi.si/valina/generalno-ciscenje Valina | Directory-hosted promo page: "cena je nizka" repeated | Avoid: keyword stuffing, price boasting without numbers, directory chrome |
| Čistilni servis Cun'jca (promo article https://www.zurnal24.si/slovenija/cisto-in-urejeno-delovno-okolje-spodbuja-dobre-rezultate-293060 , 2017) | The site `cunjca.si` returned a certificate error; not analysed | UNVERIFIED |

Pattern across the Slovenian field: green/blue "clean" palettes, stock photos of women with spray bottles, counters ("1.823 zadovoljnih strank", "500+"), badge walls, price-led or superlative copy, "Zahtevaj ponudbo" forms. Nobody does a distinctive identity, nobody shows how the work is documented. Pacom's signed work order and named worker are a genuine difference nobody advertises.

### International (sampled via fetch, text structure only; visual details not seen)

- **ISS** https://www.issworld.com/en: "PEOPLE MAKE PLACES", services × industries structure, real photography, consistent card pattern, "Let's work together". Steal: people-first slogan and honest photography. Avoid: "Read more" links everywhere.
- **Mitie** https://www.mitie.com/: large confident headlines, short plain-English body, operational photography, parallel Services and Sectors lists, "Let's talk" as the one CTA. Steal: one repeated CTA.
- **Bidvest Noonan** http://bidvestnoonan.com/: sector tiles, team section, mega-menu, "Get a Quote". Steal: restraint, sector tiles. Avoid: mega-menu complexity (not needed for one page).
- Vebego (https://www.vebego.com/en) timed out (connection error): not analysed.
- Roundups (WebCitz, Colorlib, HubSpot, Connecteam) agree on: clear quote CTA above the fold, real photos of the work and the team, visible trust proof; common failures: stock smiles, generic badges. Source: https://www.webcitz.com/blog/best-cleaning-websites/ and https://comradeweb.com/blog/best-cleaning-websites.

### What premium sites in the sector do well (applied to Pacom)
Real people and equipment, one clear CTA, named proof, calm backgrounds, services by building type, careers visibility (not needed here). Pacom's gap to exploit: documented work (signed delovni nalog), pay for actual hours, same named worker, long client relationships (Acer "skoraj 30 let").

## 8. Inspiration notes (for the design, not for copying)

- The Pacom form itself: the real "delovni nalog" and "vpisni list" are the best visual material the company has. A page that behaves like a filled-in, signed work order is true to what they do and sits far from "bubbles and sparkles".
- Dolenjska craft heritage (obrt, family firm since 1990) suggests warm paper, ink, a ballpoint blue, a typographic seal; not corporate-global.
- The company's own tones: lilac `#AB9ABF` and slate `#4B5568` from the logo, sky `#0591C9` from the icons and headings, periwinkle smocks in the photos, a cyan floor machine. All inside one palette already; the live site never uses them with discipline.
- Already used by other previews on the platform (do NOT repeat): Klingroup = "red, ki ga ne opazite" + reference map + Newsreader/Instrument Sans; v-servis = glass-wipe canvas hero + Fraunces/Hanken Grotesk. Pacom therefore gets: work-order concept, Young Serif + Schibsted Grotesk, a mailto-based "work-order builder" instead of a map or glass wipe.

## 9. Open questions for the client (carried to HANDOFF)

1. Who runs the company now, and does the client want a remembrance line? (No director named or quoted on the preview.)
2. Confirm phone 051 421 837 and email info@pacom.si as the contact for the new page (directories show others). Is Sabina Pavlin (organizatorka dela) the right named contact?
3. "Od leta 1990" vs "30 let": which wording?
4. "850+ zadovoljnih naročnikov": still true and publishable? (Shown as company's own statement, static, no counter.)
5. Headcount "22": confirm.
6. Permission to show the seven client logos and the three testimonials (names as on the site).
7. Which team photo (and are all persons in it comfortable being shown)?
8. Logo as vector; originals of photos.
9. Opening hours; service area (Dolenjska and Posavje only? beyond?).
10. Is the "bolnišnica" reference publishable by name?
11. Do they offer ironing/home help and sofa/upholstery deep cleaning today (old pages and photos suggest yes; the 2026 copy does not say)?
12. Keep Facebook link?
