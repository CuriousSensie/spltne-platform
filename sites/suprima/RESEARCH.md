# RESEARCH: Suprima, čistilni servis (slug `suprima`)

Date: 2026-12-09. Status: VERIFIED = read from the company's own site/registry (URL given) · CLAIM = company's own statement, not independently checkable · MISSING = not found.

Crawled: all 6 pages (domov, o-nas, storitve, kontakt, zaposlitev, povprasevanje), Yoast sitemaps (`/sitemap_index.xml`: post, page, category, author), `wp-json` pages/posts/users/media (105 media items, all exposed), robots.txt, page `<head>` meta/JSON-LD. Facebook page fetched logged-out (login wall: only title, og tags, profile picture visible). Instagram, Google Maps: login/JS shell only, nothing readable. Bizi, AJPES, CompanyWall read for registry data. Site content was last edited 2024-02-24 (`modified` in wp-json), so wording below is up to ~2 years old.

Images are in `sites/suprima/research/assets/site/` (59 files, de-duplicated) and `.../assets/facebook/`.

## Identity
| Item | Value | Status | Source |
|---|---|---|---|
| Brand | Suprima, "Suprima čistilni servis" (site name in SEO: "Čistilni servis Novo mesto") | VERIFIED | https://suprima-cistilni-servis.si/ (title/JSON-LD), FB title "Suprima čistilni servis \| Novo Mesto" |
| Legal name | SUPRIMA ČISTILNI SERVIS SIMON JUDEŽ S.P. (short: SUPRIMA SIMON JUDEŽ S.P.), samostojni podjetnik posameznik (sole proprietor) | VERIFIED | https://www.bizi.si/SUPRIMA-SIMON-JUDEZ-S-P/maticno-podjetje/ ; https://www.ajpes.si/podjetje/SUPRIMA_SIMON_JUDEZ_S.P.?enota=650324&EnotaStatus=1 |
| Owner | Simon Judež (also WordPress site author "Simon Judež", slug `simon`; CompanyWall: "Judež Simon") | VERIFIED | https://suprima-cistilni-servis.si/wp-json/wp/v2/users ; https://www.companywall.si/podjetje/suprima-simon-judez-sp/MM3hW7J0 |
| Address | Podbreznik 106, 8000 Novo mesto | VERIFIED | https://suprima-cistilni-servis.si/kontakt/ ; Bizi/AJPES same |
| Phone | 040 808 660 (site writes `040808660` on kontakt, `040-808-660` on home) | VERIFIED | kontakt, domov |
| E-mail | info@suprima-cistilni-servis.si. (Bizi/CompanyWall list a personal Gmail of the owner; do not use on the site.) | VERIFIED | kontakt |
| Facebook | https://www.facebook.com/suprimacistilniservis/ , 449 followers on 2026-12-09 (og:description) | VERIFIED | FB page head |
| Facebook tagline | "Čistimo za vas. Ker nam je mar. Za čistočo in za zadovoljne stranke" (with bubble emojis) | VERIFIED | FB og:description |
| Instagram, Google Business, other social | none found / not readable | MISSING | - |
| Matična št. | 7149719000 | VERIFIED | Bizi, AJPES |
| Davčna št. | SI 72936371; VAT payer: Da (SI72936371); CompanyWall: VAT payer since 19.10.2020 | VERIFIED | Bizi, AJPES, CompanyWall |
| Registered (vpis) | 1. 10. 2016, registry body AJPES izpostava Novo mesto | VERIFIED | Bizi |
| Main activity (SKD) | O81.210 Splošno čiščenje stavb. Others: O81.220 Drugo čiščenje stavb, industrijskih naprav in opreme; O81.100 Vzdrževanje objektov in hišniška dejavnost; T96.910 Osebne storitve na domu; G47.750, G47.920, G46.180 (retail/wholesale brokering) | VERIFIED | Bizi (last SKD change 1. 1. 2025) |
| Status | POSLOVNI SUBJEKT POSLUJE / Aktivna | VERIFIED | Bizi, CompanyWall |
| Size bracket / employees | Bizi: "Ni podatka o zaposlenih", "Velikost RS se ne izračunava" (sole proprietors are not sized). SKIS S.14100 Samozaposleni delodajalci = self-employed with employees (no number) | VERIFIED (no number exists) | Bizi |
| Opening hours | not on site, not on Facebook (logged-out) | MISSING | - |
| Team size, other names | not published | MISSING | - |

## What they do (own wording, shortened)
- **Positioning (home h1/intro, verbatim):** "Dobrodošli na spletni strani čistilnega servisa Suprima" / "Pri Suprimi se zavedamo, kako pomembno je ohraniti svoje prostore čiste in urejene, saj le tako ustvarimo prijetno in zdravo okolje za bivanje in delo. Z našo strokovnostjo, predanostjo in dolgoletnimi izkušnjami v čiščenju vam zagotavljamo vrhunske storitve za vsako potrebo. Ne glede ali potrebujete redno vzdrževanje čistosti ali temeljito enkratno čiščenje, smo tukaj za vas. Kontaktirajte nas in se prepričajte." CLAIM. CTA: "Pokličite nas na 040-808-660".
- **Brand line (logo + staff jacket):** "Čisto. Enostavno. Prima." VERIFIED (logo files; visible printed on the jacket in photo ZLATKA).
- **SEO title/description:** "Domov - Čistilni servis Novo mesto - Najboljši čistilni servis na dolenjskem" / "Čistilni servis Suprima Novo mesto. Čistimo za vas, ker nam je mar za čistočo in za zadovoljne stranke, dobrodošli." "Najboljši" is an unsubstantiated superlative: do not reuse. CLAIM.
- **Services, group 1, "REDNA ČIŠČENJA"** (https://suprima-cistilni-servis.si/storitve/): "Čiščenje poslovnih in večstanovanjskih prostorov": 1. "Dnevno čiščenje: ... pometanje ali sesanje tal, brisanje tal, odnos smeti, menjavanje vrečk iz koškov, ter čiščenje kuhinj, kopalnic in sanitarij, nameščanje sanitarne opreme." 2. "Tedensko čiščenje: Osnovno čiščenje, ki vključuje brisanje prahu, ometanje pajčevine." 3. "Mesečno vzdrževalno čiščenje: ... bolj temeljito čiščenje, ki vključuje čiščenje stekel, kleti, podstrešij in ostale posebne naloge." CTA "POŠLJI POVPRAŠEVANJE". CLAIM.
- **Services, group 2, "GENERALNA ČIŠČENJA"**: 1. "Po selitvi ali obnovi" (gradbeni prah in umazanija) 2. "Pomladansko čiščenje" (pranje oken, nadstreškov, čiščenje žaluzij, ribanje garaž) 3. "Čiščenje posebnih prostorov" (kuhinj, bolnišnic, laboratorijev, industrijskih objektov) 4. "Čiščenje po posebnih dogodkih" (prireditve, zabave, konference) 5. "Generalno čiščenje v večjih presledkih" ("temeljito, strojno čiščenje ... enkrat letno ali občasno"). CLAIM.
- **Customers mentioned in copy:** dom, pisarniški prostori, trgovina, industrijski objekti, gostinski lokal, večstanovanjski prostori, poslovni prostori ("čiščenje doma, pisarniških prostorov, trgovine ali industrijskih objektov"; "bodisi v vašem domu, poslovnem prostoru ali gostinskem lokalu"). CLAIM.
- **"Zakaj izbrati nas?" (4 points, verbatim headings):** "1. Izkušeno in zanesljivo osebje" (usposobljeni čistilci, pozornost do detajlov) · "2. Sodobna tehnologija in ekološki pristop" ("uporabljamo najnovejšo tehnologijo in okolju prijazne čistilne izdelke") · "3. Prilagodljivost in široka ponudba storitev" · "4. Zanesljiv partner na dolgi rok" ("Suprima stremi k dolgoročnim odnosom s strankami. Vaše zadovoljstvo je naša prioriteta"). All CLAIM.
- **Counters on /storitve:** "7 let izkušenj", "5 zvezdičnia ocena" (typo), "Zadovoljne stranke", "Posvečena pomoč". "7 let izkušenj" CLAIM (registry shows vpis 1. 10. 2016, which makes ~10 years by Dec 2026; the registry date alone does not prove when trading began). "5 zvezdična ocena" has no source: do not use.
- **About (o-nas), verbatim:** "Smo čistilno podjetje iz Novega mesta in delujemo na področju profesionalnega čiščenja in vzdrževanja prostorov po celi dolenjski regiji in širše. Z večletnimi izkušnjami in visoko usposobljenim osebjem zagotavljamo čistočo strankam. Ne glede na lokacijo, vam zagotavljamo vrhunsko čiščenje, ki je prilagojeno specifičnim potrebam vsake stranke. Naša predanost kakovosti in nenehno izpopolnjevanje storitev nas postavljata v ospredje konkurence." CLAIM.
- **Values ("Naše vrednote"):** Kakovost ("Naše delo je natančno, učinkovito in odraža visoke standarde"), Zanesljivost ("Spoštujemo roke in obljube, ki jih dajemo strankam"), Prilagodljivost ("Ponujamo prilagojene rešitve ..."), Trajnost ("trajnostne pristope pri opravljanju storitev"). CLAIM.
- **Recruiting (o-nas / zaposlitev):** "Ponujamo vam dinamično delovno okolje, stimulativno plačilo, prilagodljiv urnik ter priložnost za osebni in poklicni razvoj." Applications for "čistilke/čistilca" via a form; asks for prior experience, employers, contact number, državljanstvo. CLAIM.
- **Process (their inquiry page /povprasevanje/):** customer states service type, special wishes, address/building, size of space, desired frequency (dnevno, tedensko, mesečno); company replies "čim prej ... s ponudbo prilagojenih storitev". No stepped process on the site, so use the DEFAULT 3 steps but the inputs above are real. 
- **Areas served:** "po celi dolenjski regiji in širše" (CLAIM). Base: Novo mesto (Podbreznik, VERIFIED). No town list anywhere on the site; reference clients are in Novo mesto (hospital, fire/rescue centre).
- **Equipment, vehicles, products:** no brands or lists. Claims only: "najnovejšo tehnologijo", "strojno čiščenje", "okolju prijazne čistilne izdelke". One real photo shows a staff jacket with the Suprima logo and phone number and a plain white van (no visible branding) (see Assets, ZLATKA). No vehicle fleet statement.
- **Distinctive:** nothing unusual beyond the reference list (public institutions: hospital, fire/rescue centre; retail/restaurant chains) and the broad range from homes to hospital/laboratory/industrial cleaning. No second business line stated (registry lists retail/brokering activities, not mentioned on the site).

## References claimed (home page, section "NAŠIM STORITVAM ZAUPAJO TUDI", https://suprima-cistilni-servis.si/domov/)
10 logos, no text, no descriptions, no testimonials, no project detail. All CLAIM (not checked with the clients). Names read from the logo images/file names:
Marché (Restaurant) · Splošna bolnišnica Novo mesto · Gasilsko reševalni center Novo mesto · SPL d.d. · Zrno (zrno.si) · SŽ ŽIP · Terca (d.o.o.) · Zarja (d.o.o.) · Enigma · Hofer.
Which branch/site of Marché, Hofer, Zrno, Terca, Zarja, Enigma is served is not stated. Logo files: see Assets. These are third-party trademarks shown with no stated permission: flag in HANDOFF as "company's own claim, confirm".

## Testimonials / quotes (verbatim, only what they show themselves)
- None found. No quotes on any of the 6 pages or in the post/page content (checked rendered HTML and wp-json). Facebook reviews/posts not readable logged-out. The media library contains leftover theme-demo `avatar_1-4.jpg` and `quotes.svg` (stock portraits of strangers from the Astra "nature" demo): these are not Suprima testimonials and must never be used as such.

## Certificates, standards, awards
- None found. No ISO, no certificate, no award, no membership mentioned on the site or in what Facebook exposes. (The word "standardi" appears only in the values text: "visoke standarde".) Do not imply any.

## Numbers they publish
| Number | Where | Status |
|---|---|---|
| "7 let izkušenj" | /storitve counter | CLAIM (registered 1. 10. 2016, VERIFIED, so "od 2016" is checkable) |
| "5 zvezdičnia ocena" | /storitve counter | no basis: NOT USED |
| 10 reference logos | home | CLAIM |
| 449 Facebook followers | FB | VERIFIED on 2026-12-09 (may drift) |
| Headcount, number of clients, m2, years of client relationships | none | MISSING |

## Assets (every image found: 105 media items in the WordPress library, plus Facebook; identical copies merged)

Honest verdict: **exactly one real photo of the company exists** (staff member in Suprima jacket next to a van, black and white, 540x579, low-res, face turned away). Every other photographic image on the current site is stock (Shutterstock/Adobe-style; some are the Astra theme demo's images). Nothing shows their work, premises, equipment, or a full team. No video (media library has two `video-sup*.html` entries, not videos; not downloadable media). No vector logo: the largest logo is a PNG.

Paths are under `sites/suprima/research/assets/`. "Live" = shown on the current site as of 2026-12-09.

### A. Real, company-specific
| File | Source URL | Size | What it shows | Real? | Quality | Use |
|---|---|---|---|---|---|---|
| `site/2023_09_ZLATKA-e1694640822173-1.jpg` (same bytes as the `...173.jpg` and `2023/09/ZLATKA-e1694640822173-1.jpg`) | https://suprima-cistilni-servis.si/wp-content/uploads/2023/09/ZLATKA-e1694640822173.jpg (media id 2062, alt "čistilka"; not shown on live pages) | 540x579 | B&W phone-quality shot from behind: staff member in a light work jacket printed "SUPRIMA / Čisto.Enostavno.Prima / ČISTILNI SERVIS" with "040 808 660" above the logo, stepping into/next to a white van. File name contains a first name (ZLATKA); do not name or caption the person without asking. | REAL (staff, uniform, vehicle) | Low-res, cropped, grainy, B&W; unflattering framing | Do NOT use as hero. Possibly as a small, graded detail (uniform/van authenticity) at <=400px if the client agrees; better: ask the client for new photos. |
| `facebook/fb-og-profile.jpg` | og:image of the Facebook page (fbcdn, 720x719 served) | 720x719 | Logo "sUPRIMA Čisto.Enostavno.Prima" on light-blue bubbles background with silver/blue swoosh | Real brand graphic (their FB profile picture) | Good for a graphic, 720px | Brand colour/bubble motif reference; not a photo. |

### B. Logos / brand graphics (theirs)
| File | Source URL | Size | What it shows | Use |
|---|---|---|---|---|
| `site/2023_10_suprima-1.png` (= `suprima.png`, `suprima-2.png`) | /wp-content/uploads/2023/10/suprima-1.png (id 2305; live header logo and JSON-LD logo) | 941x403 RGBA | Wordmark "sUPRIMA" (the U holds a bucket/water scoop with a mop handle), tagline "Čisto.Enostavno.Prima", dark blue + light blue | Main logo. Largest transparent version found. Slightly soft/upscaled edges; trace to SVG if a crisp logo is needed. |
| `site/2023_09_logo-suprima.png` | /2023/09/logo-suprima.png (id 8) | 781x452 RGBA | Same logo with "040 808 660" above wordmark, on white | Variant with phone; do not use as header logo |
| `site/2023_10_666-1.png` | /2023/10/666-1.png (id 2216) | 941x474 | Logo, lighter, with "PhotoRoom" watermark bottom right | Do not use (watermark) |
| `site/2023_09_777.jpg` | /2023/09/777.jpg (id 24; live footer logo) | 941x399 | Logo on white, JPEG | Fallback only |
| `site/2023_09_cropped-777.jpg` | /2023/09/cropped-777.jpg (id 2006; site icon/favicon) | 512x512 | Tight crop of the "U" + part of text | Favicon source |
| `site/2023_09_cropped-444-1.png` | /2023/09/cropped-444-1.png (id 1884, alt "SUPRIMA logo") | 512x512 | Crop of the "sU" with bucket and "Čisto.Enos..." | Icon source (the "U" mark) |
| `site/2023_09_444.png` | /2023/09/444.png (id 21) | 320x155 | Logo on blue-bubble background | Brand motif reference |
| `site/2023_09_cropped-444.png` | /2023/09/cropped-444.png (id 22) | 320x106 | Cropped logo on bubbles | Not needed |
| `site/2023_09_555.png` | /2023/09/555.png (id 23) | 799x458 | Business-card-like banner: logo on bubbles with silver and dark-blue swoosh | Brand palette reference (light blue, mid blue, silver) |

Brand colours seen in logo/profile: deep blue (~#2f4a9a to #1d4aa0), light blue/aqua bubbles, silver swoosh, white.

### C. Reference client logos (CLAIM; copies of the same files exist under 2023/09 and 2023/12)
| File | Client | Size | Notes |
|---|---|---|---|
| `site/2023_09_MARCHE-1.png` | Marché Restaurant | 1200x776 RGBA | Good |
| `site/2023_09_splosna-bolnisnica-novo-mesto-1.png` | Splošna bolnišnica Novo mesto | 283x78 RGBA | Small but clean |
| `site/2023_09_gasilsko-resevalni-center-nm-1.png` | Gasilsko reševalni center Novo mesto | 225x224 palette PNG | Small |
| `site/2023_09_spl-1.png` | SPL d.d. | 190x112 palette PNG | Small, jaggy when enlarged |
| `site/2023_09_zrno-1.jpg` | Zrno | 371x136 JPEG | OK, orange box |
| `site/2023_09_sz-zip-1.png` | SŽ ŽIP | 140x110 | Tiny, low quality |
| `site/2023_09_terca-doo-1.jpg` | Terca d.o.o. | 248x203 JPEG | White background |
| `site/2023_09_zarja-doo-1.jpg` | Zarja d.o.o. | 180x180 JPEG | White background |
| `site/2023_09_enigma-1.jpg` | Enigma | 500x300 JPEG | Dark background |
| `site/2023_09_hofer-1.png` | Hofer | 512x512 RGBA | Good |

### D. Stock photography on the current site (NOT their work; per RULES.md, stock the company uses counts as stock)
| File | Source URL / where live | Size | What it shows | Verdict |
|---|---|---|---|---|
| `site/2023_09_ciscenje-3-1.jpg` | /2023/12/ciscenje-3-1.jpg; live HOME hero background | 1024x683 | Close-up: person in jeans mopping a blue linoleum corridor, blue bucket | Stock. Decent, mid-res. Last-resort fallback hero. |
| `site/2023_09_redno-ciscenje.jpg` | /2023/12/redno-ciscenje.jpg; live /storitve | 1500x1200 | Legs in white overalls mopping, blue/yellow cleaning trolley | Stock (Shutterstock-style), good quality |
| `site/2023_09_Generalno-ciscenje.jpg` | /2023/12/Generalno-ciscenje.jpg; live /storitve | 800x450 | Two cleaners (green dungarees) tidying a living room, rolling a rug | Stock, small |
| `site/2023_12_cistilni-servis-1.jpg` | /2023/12/cistilni-servis-1.jpg; live /o-nas | 564x845 | Red bucket, gloves, spray bottles, sponges and mop on a wooden floor in a living room | Stock, portrait |
| `site/2023_09_cistilke-1.jpg` | /2023/12/cistilke-1.jpg; live /o-nas (image block) | 1080x675 | Two cleaners in teal dungarees in an office, yellow glove holding bucket | Stock, good |
| `site/2023_09_CISTILNE-STORITVE-scaled-1.jpg` | /2023/12/CISTILNE-STORITVE-scaled-1.jpg; live /storitve | 2560x1707 | Blue spray bottle, yellow gloves, green cloth on a white table, grey sofa | Stock, high-res, product still-life |
| `site/2023_09_KONTAKTIRAJTE-NAS-1-1.jpg` | live /kontakt | 768x372 | Contact icons (mail, phone, @, mobile, pin) on pinned notes | Stock clip-art, generic |
| `site/2023_09_cistilni-servis-e1695735798894.jpg` | /2023/09/ (id 2210) | 1018x626 | Same corridor-mop photo as ciscenje-3, wider crop | Stock (not live) |
| `site/2023_09_ciscenje-tal-e1694640547953.jpg` | id 2059 | 1024x634 | Same corridor-mop photo again | Stock (not live) |
| `site/2023_09_ciscenje.jpg`, `2023_09_ciscenje-2.jpg` | ids 2010, 2012 | 1172x1078 | Blue-gloved hand wiping a window with spray | Stock (not live) |
| `site/2023_09_ciscenje-1.jpg` | id 2011 | 1171x831 | Same window shot with white strip at top | Stock (not live) |
| `site/2023_09_5a11ccbe57127cf8c0597fd58ae52545.jpg` | id 2025, alt "ciscenje poslovnih prostorov" | 563x395 | Woman in yellow gloves wiping a dual-monitor desk | Stock (not live) |
| `site/2023_09_81f76bf89a2442ff89db36c627b9cbdc.jpg` | id 2005 | 417x626 | Woman with squeegee and spray cleaning a window | Stock (not live), low-res |
| `site/2023_09_team-e1694641155763.jpg` | id 2063, alt "čistilke" | 1200x490 | Five people in blue aprons, hands stacked, with cart and vacuum | Stock "team" shot: must never be presented as Suprima's team (not live) |
| `site/2023_09_suprima.webp` | id 2003 | 1000x600 | Woman in blue apron vacuuming a bright office, two colleagues behind | Stock (not live) |
| `site/2023_09_white.webp` | id 2004 | 1080x1920 | Nearly blank white | Unusable |

### E. Theme-demo leftovers in the media library (Astra "nature" starter; never theirs, not on the live pages)
`site/2021_11_avatar_1.jpg`..`avatar_4.jpg` (285x280, stock portraits), `2021_11_avatar_on_about.png`, `2021_11_avatar_on_home.png` (128x128 portraits), `2021_11_contact-hero.jpg` (1170x600), `2021_11_contact-hero-1.jpg`, `2021_11_header-hero-1.jpg`, `2021_11_services-hero.jpg` (1920x500), `2021_11_footer-hero-big.jpg` (1920x600), `2021_11_footer-hero-mobile.jpg` (1075x600), `2022_01_header-hero.jpg` (1920x967), `2021_11_leaf.jpg` (470x570), `2022_01_demo-screenshot.jpg` (1200x630, screenshot of the demo "we all love nature"), `2023_09_service-1.jpg`, `service-2.jpg`, `service-3.jpg` (370x500, mountain scenes), `2021_11_logo-green.svg`, `2021_11_logo-white.svg` (template logos), `2021_11_quotes.svg` (quote glyph), `2023_09_down-arrow-red-24813.png` (640x1280 red arrow clip-art). All landscapes/portraits unrelated to cleaning. Ignore.

Also: the Yoast og:image for the home page is the Marché logo (`MARCHE-1-300x194.png`), which is wrong for sharing.

## Current site defects worth fixing
- Titles/SEO: og:locale `en_US`, JSON-LD `inLanguage` en-US, og:image is the Marché logo, sitemap/links are `http://`, a public "Hello world!" post, a default-WordPress `users` endpoint exposing the owner's name.
- Unsubstantiated superlatives in title ("Najboljši čistilni servis na dolenjskem") and "vrhunske storitve"; "5 zvezdičnia ocena" counter with typo and no source; "Zadovoljne stranke" and "Posvečena pomoč" counters with no figures.
- Typos in copy: "odnos smeti" (should be odnašanje/odvoz), "5 zvezdičnia", "nameščanje sanitarne opreme" unclear. "Posvečena pomoč" odd Slovenian.
- Three contact forms with English "Please enable JavaScript in your browser to complete this form." (kontakt, zaposlitev, povprasevanje). Header nav has 6 items. Cookie banner links "Pogoji uporabe" to an ip-rs.si PDF with `?utm_source=chatgpt.com`.
- All photography is stock; reference logos are tiny (some 140x110) and shown without any context (no what/where/since).
- No opening hours, no named contact person, no service-area towns, no price or "how it works", no map.

## MISSING
- Opening hours; response time promise; names of staff/owner on the page (owner name is public only via the legal name and WP author).
- Real photos of work, team, vehicles, equipment, premises (only one low-res staff/van photo exists).
- Testimonials, reviews (Google/Facebook ratings not readable), certificates, awards, memberships.
- Number of employees, number of clients, years of the listed relationships, which sites of reference clients are cleaned.
- Equipment/product brands, cleaning checklists, frequencies per customer type, pricing.
- Towns actually served beyond "dolenjska regija in širše".
- Vector logo; Facebook cover photo and gallery (login wall; only the profile picture is accessible).
- Instagram / Google Business Profile: not findable.
