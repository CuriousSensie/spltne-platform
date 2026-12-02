# RESEARCH: Čistilni servis Blišč Pro (Irenca De Gaia s.p.)

Researched 2 Dec 2026. Every fact is marked **VERIFIED** (with source) or **UNVERIFIED**. The build agent must use only VERIFIED facts, and only the UNVERIFIED ones the master prompt explicitly allows.

The partner's chat was not available. The old site was reconstructed from Wayback Machine snapshots and from the live site, which still exists (see 1.2).

---

## 0. Headline findings

1. **The company does have a website today.** `blisc1.si` is live (WordPress 7.1.5 + Elementor, "Čistilni Servis BliščPro"). It is a one-page site with an AI-generated hero (a "DALL·E" cleaner with pink gloves and bottles), keyword-stuffed copy, a floating call button and a blue-teal look. It was last modified 2026-09-07 and was renamed from "Blišč1" to "BliščPro" with a new logo. The partner's note says "don't have a website". Probably the client does not count this one, or the partner has not seen it. Flag it in the HANDOFF.
2. **The legal entity is old, not new.** The sole proprietorship (s.p.) was entered in the AJPES register on **3 Mar 2008** under registration number 3284379000. Only the brand and name changed: "Čistilni servis Blišč 1 …" became "Čistilni servis Blišč Pro, Irenca De Gaia s.p.", and the seat moved to Vodice on 1 Sep 2026. Bizi shows no predecessor company, so "newly established" in the partner's note most likely means the new brand and name. "Cleaning since 2008" is supported by the register entry date, but not by anything the business publishes. The site may not claim it until the client confirms (see the copy slot in the master prompt).
3. **No real photos exist.** The only photos on any source are AI renders. The only usable asset is the new logo (navy and orange PNG, 1024 px). The site is planned on art-directed SVG/CSS visuals built from the logo's roof and sparkle motifs.
4. **The old site's most useful content is its inquiry forms.** In 2022 it had two multi-step forms (business and residential). They list exactly which tasks, rooms, frequencies and special conditions the company quotes on. They are reused as a mock "povpraševanje" builder that ends in a `mailto:` (see master prompt section 5).

---

## 1. Identity (verified)

### 1.1 Business registry (Bizi.si, data from AJPES / TSmedia), fetched 2026-12-02
Source: https://www.bizi.si/IRENCA-DE-GAIA-S-P/maticno-podjetje/

| Field | Value | Status |
|---|---|---|
| Long name (PRS) | ČISTILNI SERVIS BLIŠČ PRO, IRENCA DE GAIA S.P. | VERIFIED |
| Short name | IRENCA DE GAIA S.P. | VERIFIED |
| Legal form | Samostojni podjetnik posameznik (sole proprietor), micro unit | VERIFIED |
| Address | Šinkov Turn 35C, 1217 Vodice (občina Vodice, UE Ljubljana, osrednjeslovenska) | VERIFIED. Last change "Sprememba sedeža in/ali naslova", dated 1 Sep 2026 |
| Earlier address | Ulica Željka Tonija 18, 1211 Ljubljana-Šmartno | VERIFIED. Shown on the 2022 old site contact page and in earlier Bizi data |
| Registration date (datum vpisa) | 3 Mar 2008 (AJPES izpostava Ljubljana); transaction account opened 10 Mar 2008 | VERIFIED |
| Employees | "5 do 9 zaposlenih" (band) | VERIFIED. The partner says 6, which is consistent and still UNVERIFIED as an exact number |
| Main activity (SKD) | O81.210 Splošno čiščenje stavb | VERIFIED |
| Other activities | O81.220 Drugo čiščenje stavb, industrijskih naprav in opreme; O81.230 Drugo čiščenje; O81.300 Urejanje in vzdrževanje zelenih površin in okolice; T96.910 Osebne storitve na domu | VERIFIED |
| Status | Posluje (active) | VERIFIED |
| Phone | 041 205 696 | VERIFIED. Bizi, live site, 2022 site |
| E-mail | blisc1@gmail.com | VERIFIED as published on Bizi. NOT shown on the live site. Confirm it is the address the client wants on the new site |
| Earlier trade names | "Čistilni servis Blišč 1 Irenca De Gaia s.p." and two earlier registered names built on a former surname of the owner | VERIFIED. The former-surname names are not to be used anywhere on the site |

Tax and registration numbers are in the registry. They are not needed on the preview, so do not display them.

Revenue: the free Bizi view hides financials. The partner's "300 k€ in 2025" is **UNVERIFIED** and must never be published.

Look-alikes that are NOT this business and must never be mentioned: BLIŠČ d.o.o. (PE OLGA, Moste 1E) and EURO BLIŠČ d.o.o. (both appear in Bizi results). No relation was found.

### 1.2 Live website: https://blisc1.si/ (fetched 2026-12-02, curl + headless Chromium screenshot)
- Title: "Čistilni Servis BliščPro - profesionalni pristop čiščenju". og:site_name: "BliščPro - Top Čistilni Servis - Kvaliteta in Zanesljivost 041 205 696". The page was published 2024-05-23 and modified 2026-09-07.
- Stack: WordPress + Elementor + All in One SEO; one page (`/`), plus a stray `hello-world` and `uncategorized` category left over in the Wayback capture.
- Visuals: AI-generated hero, a photoreal cleaner in a bright blue-teal kitchen, with a translucent text card. The logo is centred over the image. A huge orange phone number sits over the bottle cluster. The page also has a green floating call button and a Facebook button. Two further AI renders are an office tower and a family house. The logo file is `wp-content/uploads/2026/09/logotip-NEW.png`.
- Contact on page: phone `041 205 696` (`tel:+386 41 205 696`) and a Facebook link. No e-mail, no address, no opening hours.
- Reference copy (see section 2.2). Screenshot of the current state: `research/reference/blisc1-live-2026-12-02.jpg`.

### 1.3 Facebook
https://www.facebook.com/profile.php?id=61559038740882. The page is titled "Čistilni servis Blišč Pro | Vodice". It had about 27 followers and the category "cleaning service" on 2026-12-02 (from the public og tags). It is VERIFIED as the same business (linked from blisc1.si). No photos could be read without login.

### 1.4 Not found
Zlate strani, Najdi.si, Google Business, Instagram, LinkedIn, mojedelo ads, press and reviews were searched. Nothing was found for this business, so there are no reviews, ratings, testimonials or reference clients. The web search tool returned only Bizi pages.

---

## 2. The old website, reconstructed

### 2.1 Timeline (Wayback CDX, https://web.archive.org/cdx/search/cdx?url=blisc1.si&matchType=prefix)
| When | What |
|---|---|
| 2014-01 | `blisc.si` captured with status 400 only. Nothing recoverable. |
| 2017-06 | First capture of `blisc1.si`: Joomla (Gantry template, RokNavMenu). The Wayback index also holds about 25 gibberish `.xhtm/.cgi` spam URLs under the domain from 27–29 Jun 2017, which suggests the site was hacked or abused. |
| 2018-11 | Joomla home with three icon tiles ("Poslovni prostori", "Stanovanjski objekti", "Generalna čiščenja"), a cookie bar, an "admin" and an "employee" login icon, and a tiny cyan "BLIŠČ 1" text logo (`images/logo1.png`, 99×38). |
| 2022-05 to 08 | Joomla pages: `/index.php/ciscenje-poslovnih-prostorov`, `/ciscenje-stanovanjskih-objektov`, `/generalna-ciscenja`, `/cistilni-servis-dobro-ciscenje`, `/kontakt`, `/povprasevanje-poslovni-prostori`, `/povprasevanje-stanovanjski-objekti` (each with a `/view/form` multi-step form). Footer "Partner" block with four small images. |
| 2024-05-23 | Rebuilt on WordPress with Elementor. One page with anchors (#poslovni, #stanovanjski, #generalna), AI images, a Facebook button and a Call Now button. |
| 2026-09 | Rebranded "BliščPro" with a new logo (`logotip-NEW.png`). The Facebook page is renamed "Blišč Pro". |

Wayback went "Temporarily Offline" during the session, so the Joomla-era logo (`images/logo.png`, `CleMan.png`) could not be fetched. This is not important.

### 2.2 Copy of the old site (VERIFIED as the client's own words; Slovenian, with errors that are NOT to be copied)

**Home / claims (2018–2026)**
- "Blišč1 je eden vodilnih čistilnih servisov na področju celotne Slovenije" (puffery; do not reuse).
- "Ne želimo biti zgolj eden izmed čistilnih servisov, ki jih je roko na srce na našem tržišču ogromno. S klientom želimo vzpostaviti komunikacijo in odnos, ki temelji na zaupanju in dobrem sodelovanju." This is the useful brand statement.
- "Čistilni servis, ki se prilagaja vam in ne obratno". This is the key promise, used as the hero H1.
- Property list: profesionalni pristop čiščenju · strokovno usposobljen kader · hitro reševanje nastalih situacij · prijazna in strokovna komunikacija · urejenost · najnovejše tehnike čiščenja · čiščenje na visokem nivoju.
- "Mnogo zadovoljnih poslovnih partnerjev nam daje zaupanja vredno ime" (no partner is named, so never reuse it).
- "Delujemo na področju celotne Slovenije … možnost koriščenja enega čistilnega servisa za več stavbenih enot." "Nudimo vam tudi ekološko čiščenje."
- "Klientom želimo ponuditi karseda raznovrstno rešitev … redno čiščenje, generalno čiščenje, čiščenje oken, čiščenje s čistilnimi stroji ali čiščenje na višini in težko dostopnih mestih. Opcija tudi čiščenje oken na dvižni košari."
- Contact page 2022: "INFO NONSTOP"; Irenca De Gaia; Ulica Željka Tonija 18, Ljubljana - Šmartno; 041 205 696.

**Poslovni prostori**: "Delovno okolje je prostor, kjer preživimo večji del svojega življenja … Za vas redno vzdržujemo red in čistočo v vaših pisarnah, sejnih sobah, čajnih kuhinjah ter ostalih prostorih." "Redno čiščenje … zniža motnje na delovnem mestu." Termini po dogovoru; prilagajanje izrednim potrebam. **"Možno je tudi samo nadomestno čiščenje … v času dopustov, bolniških ali drugih izrednih dogodkih."** Values: "Diskretnost, samoiniciativa ter visoka stopnja osebne odgovornosti, so temeljne lastnosti našega kolektiva". The 2022 "dobro čiščenje" page adds: "notranje čiščenje vseh vrst stavb, poslovnih enot, trgovin, gostinskih lokalov, uradov in drugih poslovnih stavb, šol, vrtcev ter stanovanjskih objektov".

**Stanovanjski objekti**: busy-life pitch ("naj opravi čiščenje naš čistilni servis namesto vas"). "Nudimo hkrati tudi čiščenje večstanovanjskih stavb … čistoča in higiena v skupnih prostorih." Termini po dogovoru.

**Generalna čiščenja**: "Podjetja in upravniki večjih stavb čiščenje oken … prepuščajo nam. Smo hitri, natančni in prilagodljivi." Offer list: enkratno generalno čiščenje poslovnih ali stanovanjskih prostorov · enkratno, letno ali polletno čiščenje stekel/oken · enkratno, letno ali polletno ribanje tal · enkratno, letno ali polletno globinsko čiščenje talnih oblog · čiščenje ob ali po selitvi · generalno čiščenje po gradbenih delih ali adaptacijah · čiščenje novogradenj · čiščenje po naravnih nesrečah (poplave, požar). "Čiščenje izvajamo tudi na težko dostopnih mestih in na višini (oken, stekel)."

**Inquiry forms (2022)** (source: https://web.archive.org/web/20220703182841/http://www.blisc1.si/index.php/povprasevanje-poslovni-prostori and `…/povprasevanje-stanovanjski-objekti`)
- Intro: "Povpraševanje velja kot tako in je zgolj informativne narave. Omogoči, da vam kot čistilni servis predložimo okvirno ceno storitve."
- Step 1 (Osnovni podatki): ime, priimek, (podjetje), telefon, e-pošta, naslov objekta, pošta, kraj.
- Step 2: termin opravljanja, pogostost, število oseb, predvidene delovne ure dnevno, čas (dopoldan / popoldan / ponoči / ni pomembno), vrsta enote in kvadratura (poslovni: pisarne, skladišče, skupni prostori, toaleta; stanovanjski: kuhinja, dnevna soba, spalnica, toaletni prostori, hodnik, terasa), m².
- Step 3, wanted services (business): praznjenje košev za smeti, praznjenje rezanega papirja, brisanje miz, brisanje pohištva, čiščenje elektronskih naprav, čiščenje vrat, čiščenje sanitarij, čiščenje čajne kuhinje, sesanje poda, pomivanje tal, čiščenje vhoda, čiščenje reklamnih napisov, generalno čiščenje 1x / 2x / 3x letno. Posebnosti: čiščenje na višini, občutljivi materiali, kodiran vstop. Opombe. The success text was "Najlepša hvala za vaše povpraševanje…".

### 2.3 Imagery of the old site
- Joomla era: three stock icon PNGs (building, commercial building, two-storey house), a tiny "BLIŠČ 1" text logo in cyan, and login icons. Nothing reusable.
- WordPress era (2024 to 2026): AI renders (`bb.webp` office tower, `both.webp`, a "DALL·E" house). They are **not real work photos** and carry misleading, generic imagery. Do not use them. They were downloaded, inspected and deleted from the worktree.
- Real brand asset: the logo only (see ASSETS.md).

### 2.4 What the old site did badly (so the preview must be visibly better)
SEO word-stuffing ("čistilni servis" in every sentence), Slovenian errors ("izvedeje", "vsaših", "storite", "individumu", "asortima"), puffery ("eden vodilnih … celotne Slovenije"), invented-feeling "mnogo zadovoljnih partnerjev" with none named, AI imagery, no address or e-mail, no process, no FAQ, no proof, inquiry forms that need JavaScript, a cookie banner and a hacked-spam history.

---

## 3. Industry context (what the evidence says about this business and its buyers)

**Evidence of who buys from this company (from the company's own pages and registry activities):**
- **Businesses and institutions**: offices, meeting rooms, tea kitchens, shops, restaurants/bars, public offices, schools, kindergartens, warehouses (2022 inquiry form), plus "upravniki večjih stavb" for window cleaning. Their regular cleaning is built around fixed terms and **cover for staff absence**, the typical B2B value.
- **Households and apartment buildings**: dwellings, houses and common areas of multi-apartment buildings.
- **Project work**: post-construction, new builds, moves, flood/fire damage. This is one-off, high-trust and usually urgent.
- Scale: micro unit, 5–9 employees (registry). The partner's 300 k€ turnover (UNVERIFIED) with six people implies mostly contracted B2B work, not only households. **Decision: lead with business premises, keep the household path equally easy.**

**Market (Slovenia):** the cleaning market is very fragmented, with many sole proprietors and micro firms. Most local sites look alike: stock photos of gloved hands, "Zahtevajte ponudbo", emoji or checkmark icon rows, counters ("500+ zadovoljnih strank", "20+ let"), and phone numbers in the header. Few show named references or a process. None found uses a distinctive visual identity. The old Blišč site fits the pattern, which is the opening: a restrained, branded, honest single page stands out immediately.

**What premium cleaning sites do well (from the international set, section 4):** one clear primary action, instant-quote or "book a consultation" front and centre; a three-step "how it works"; calm white space; real photography of finished rooms instead of mops; named insurance/certification; and a short FAQ. What they get wrong at the high end: all-caps tracking everywhere, stock people, generic "luxury" words.

---

## 4. Competitor and reference sites (opened 2 Dec 2026)

Note: text extraction through the fetch tool plus three headless-Chromium screenshots (blisc1.si, divaplus.si, luxecleaning.ca). kar5.si served a bot check, so it is not analysed.

### Slovenian
| Site | What it does | Steal | Avoid |
|---|---|---|---|
| **divaplus.si** (Diva+, Škofljica/Ljubljana) | Dark navy hero over a photo of a ladder in greenery. H1 "Najvišji standardi čiščenja." with the last word in bright blue. Nav Storitve/Delo/Cenik/Mnenja/O nas/Kontakt; a phone pill in the nav; Google 4.5 (35 reviews) badge; client-logo strip; "Naš znak je plus" motif | A single bold typographic H1 with one coloured word; the logo's shape turned into a large outline ornament (the plus); phone pill in the nav | Superlatives ("Najvišji standardi"), "500+ strank" counters, a cookie card over the hero |
| **danteservis.si** | Ljubljana. 14-item service dropdown; "AI Asistent" link; claims 500 clients, 20+ years, 100% satisfaction, vetted insured staff; counters render "0+" | Breadth of service titles (post-construction, high-altitude, 24/7 urgent) as proof of range | Counters, emoji-icon cards, "100%" guarantees |
| **cistilni-palcek.si** (Palček & Company) | Four service blocks with photos; five trust words "Prilagodljivo · Ekološko · Izkušeno · Lokalno · Profesionalno"; "številni upravniki blokov" | Block / apartment-building positioning | Checkmark emojis, typos in headline, dated look |
| **extra-cisto.com** | Heavy trust claims (24 years, 250,000 cleanings), three 5★ quotes, client logos | Slogan "Vaš prostor, naša skrb" is catchy but generic | Unsourced numbers, stock cleaners |
| **toppartner.si** | Property-maintenance angle ("Za upravnike"), a four-step process (povpraševanje → pregled → ponudba → termin), "ne tekmujemo v najnižji ceni", frog mascot | Process in four plain steps; a plain statement about price positioning; an "upravniki" path | Mascot, emoji bullets, 13-item nav |
| **klingroup.si** (client of the same agency, brief in `temp.md`) | Koroška family cleaner | The sober editorial B2B tone | Must not look like it: no serif editorial, no sage green, no reference map |
| **blisc1.si** (the client today) | See 1.2 | Phone-first | AI hero, teal, glass cards, huge orange phone number, keyword prose |

### International
| Site | What it does | Steal | Avoid |
|---|---|---|---|
| **luxecleaning.ca** | Centred serif logo, one big photo hero with a white card, a single black button "GET AN INSTANT PRICE →", three-step booking, banded service sections (commercial / home / moving / post-construction) | A single, unmissable primary action; the post-construction and commercial bands | Spaced all-caps heading everywhere; a white box on a photo |
| **domesticdivas.org** | "Luxury commercial & residential cleaning", a two-line split H1, restrained white bedroom imagery, "Book a Consultation", service tiles for residential/commercial/coating | Restraint, big quiet type, a consultation CTA repeated after the trust block | "Luxury" vocabulary, shop and blog clutter |
| **ivyglove.com** | Dark green + white, estimate-first ("Book an Estimate"), four service cards (commercial, conventional, deep clean, post-construction), pull-quote testimonials | A colour so deliberate it works as identity; a consultation-first flow | Four equal service cards as the main idea |
| **myclean.com** | Benefit-led hero, instant-pricing form above the fold, media/review bar | A form that captures size and frequency up front (we reuse it as the povpraševanje builder) | Review badges we cannot supply |

### Net direction
Almost every competitor wins on "we are professional" and loses on identity. Blišč Pro already owns an identity: a roof, sparkles, navy and orange. The page should look like a polished navy surface with orange glints, and be built from the roof and sparkle shapes and typography, with no stock photography.

---

## 5. Inspiration notes (for the design decisions in the master prompt)
- The name means "shine/gleam". The logo already encodes the idea: a roof (the building is the object of care) and four-point sparkles (glints on a polished surface). Navy `#1D2234` plus orange `#F99F16` is a lacquer-and-glint palette, much like the finish on a car or a lacquered black piano.
- The brand's wordmark is a heavy, widely tracked sans, with "PRO" tucked in the upper right. A display grotesque with character (not a neutral one) will carry it.
- Slovenian č, š and ž carry carons (little "v" accents), and in Slovene they are sometimes described as "strešica" (roof). Š and Č appear in BLIŠČ, which makes a nice **design** rationale: the roof sits on the letter. Used only as a rationale, not as a copy claim.
- Real photography to ask the client for is listed in the master prompt (section 4.5).

---

## 6. Open questions (summarised; the full list is in the master prompt, section 9)
1. Confirm "od leta 2008" and what exactly started then (the register shows the s.p. since 3 Mar 2008).
2. Is blisc1.si going to be replaced by this site? Is the partner aware it is live?
3. Which e-mail goes on the site (`blisc1@gmail.com` from Bizi is not on the live site)?
4. Confirm the Vodice address and whether it should be shown (the site moved there on 1 Sep 2026).
5. Is "celotna Slovenija" the real service area? Which regions in practice?
6. Team size (the registry says 5–9, the partner says 6). May the site say so?
7. Are there named reference clients, and permission to show them?
8. Is the "ekološko čiščenje" claim backed by something specific?
9. Opening hours or "nonstop" availability (2022 site said INFO NONSTOP).
10. Real photographs, and a vector (SVG) logo.

## 7. Sources
- https://www.bizi.si/IRENCA-DE-GAIA-S-P/maticno-podjetje/ (registry data, 2026-12-02)
- https://blisc1.si/ and https://blisc1.si/wp-json/wp/v2/pages (live site, fetched 2026-12-02)
- https://web.archive.org/cdx/search/cdx?url=blisc1.si&matchType=prefix&output=json (CDX listing) and snapshots 20170629031842, 20181113184059, 20220516190219 (generalna), 20220516193510 (kontakt), 20220516193618 (dobro čiščenje), 20220516193652 (stanovanjski), 20220516192723 (poslovni), 20220703182841 and 20220703175205 (inquiry forms), 20250218004146 (WordPress home)
- https://www.facebook.com/profile.php?id=61559038740882
- https://www.divaplus.si/ · https://www.danteservis.si/ · https://cistilni-palcek.si/storitve/ · http://extra-cisto.com/ · https://www.toppartner.si/profesionalno-ciscenje · https://www.luxecleaning.ca · https://domesticdivas.org/ · https://www.ivyglove.com · https://www.youraspire.com/blog/cleaning-business-websites
- Fonts: `@fontsource-variable/bricolage-grotesque@5.3.0` and `@fontsource-variable/albert-sans@5.3.0` on npm (OFL-1.1); glyph coverage of č š ž Č Š Ž checked in the latin-ext woff2 files with fontTools.
