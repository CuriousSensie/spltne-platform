# RESEARCH: Čistilni servis Deluxe (slug `deluxe`)

Date: 2026-12-10. Status: VERIFIED = read from the company's own site/registry (URL given) · CLAIM = company's own statement, not independently checkable · MISSING = not found.

Crawled: all 10 pages in `page-sitemap.xml` (domov, steam-cleaning, nase_storitve, blog-zapisi, politika-zasebnosti, kontakt, splosni-pogoji, cart, reference, cenik), `/nasveti/`, all 9 blog posts, 11 testimonial posts, 5 service posts, 4 FAQ posts, 15 project posts, project/service/testimonial categories (the 13 Yoast sitemaps), `robots.txt`, page `<head>`/JSON-LD, `wp-json` (pages, posts, users, media; custom post types are NOT exposed in REST). Media: REST says 267 items but only lists ~115 publicly; I downloaded the union of REST media + every upload referenced in rendered HTML = 148 files (there may be a few unlisted ones). Facebook: logged-out fetch returns only the page title. Instagram: no link on the site, none found. Google Business: not readable. Registry via Bizi (redirect from matična št.) and CompanyWall. Last edit of the home page: 2026-10-14; cenik 2026-09-18; newest testimonial post 2026-03-17.

Files: `sites/deluxe/research/assets/` → `site/` (all 148 downloads, original names flattened `YYYY_MM_name`), `logo/` (logos + SVG), `real/` (their own process photos).

## Identity
| Item | Value | Status | Source |
|---|---|---|---|
| Brand | "Čistilni servis Deluxe" (logo: "Deluxe / ČISTILNI SERVIS") | VERIFIED | https://cistilniservis-deluxe.si/ (title, JSON-LD) |
| Legal name | Čistilni servis Deluxe, Alja Filipovič s.p. (registry: "Čistilni servis, Filipovič Alja s.p."), samostojna podjetnica (sole trader) | VERIFIED | JSON-LD Organization name; https://cistilniservis-deluxe.si/politika-zasebnosti/ ; https://www.bizi.si/FILIPOVIC-ALJA-S-P/ ; https://www.companywall.si/podjetje/filipovic-alja-sp/MM79oFhY |
| Owner | Alja Filipovič (also the WordPress author "Alja"; testimonials address her by name: "Vau Alja, izgleda kot novo!") | VERIFIED | legal name above; testimonial post `/carpetx_testimonials/nik/` |
| Address | Rimska ulica 2, Prevoje pri Šentvidu, 1225 Lukovica (footer); /kontakt/ shows "Rimska ulica 2, 1225 Lukovica" | VERIFIED | footer of every page; https://cistilniservis-deluxe.si/kontakt/ ; Bizi "Rimska ulica 2, Prevoje pri Šentvidu, 1225 Lukovica" |
| Second pickup point (machine rental) | Kropa 111b, 4245 Kropa | VERIFIED (cenik) | https://cistilniservis-deluxe.si/cenik/ |
| Phone | +386 (0)41 589 719 (kontakt, footer); header prints "+386 (0)41 58 97 19" (same number, other grouping). No `tel:` links anywhere. | VERIFIED | https://cistilniservis-deluxe.si/kontakt/ |
| E-mail | info@cistilniservis-deluxe.si (no `mailto:` links). Bizi/CompanyWall list the owner's personal Gmail: do not use on the site. | VERIFIED | kontakt, Bizi |
| Facebook | https://www.facebook.com/cistilniservisDeluxe (page title "Čistilni servis Deluxe \| Domzale"; nothing else readable logged-out). Linked only in JSON-LD `sameAs`, not as a visible link. | VERIFIED (existence) | JSON-LD; WebFetch of the page |
| Instagram, Google Business, TikTok | none linked, none found | MISSING | - |
| Matična št. / Davčna št. | 8008477000 / 69171149 | VERIFIED | politika-zasebnosti; Bizi; CompanyWall |
| Registered (vpis) | 1. 7. 2017 (politika-zasebnosti: "vpisano v Sodni register Republike Slovenije s 1.7. 2017") ; CompanyWall: reg. organ AJPES izpostava Ljubljana | VERIFIED | politika-zasebnosti; Bizi; CompanyWall |
| Main activity (SKD) | 81.210 Splošno čiščenje stavb; Bizi "Dejavnost TSmedia: Čiščenje"; SKIS S.14100 Samozaposleni delodajalci | VERIFIED | CompanyWall; Bizi |
| VAT | Not a VAT payer ("Zavezanec za DDV: Ne") | VERIFIED | Bizi, CompanyWall (relevant for price wording: prices on cenik are without VAT charge, but the site does not say "z DDV"/"brez DDV") |
| Status / size | Aktivna; CompanyWall size bracket "Mikro enote"; employee count: CompanyWall shows 0 average employees (but SKIS says self-employed with employees): headcount unclear | VERIFIED (bracket) / MISSING (headcount) | CompanyWall |
| Third-party rating | CompanyWall: "Bonitetna ocena 2026: AAA", "Certifikat bonitetne odličnosti 2026", no blocked account, no tax debt. This is CompanyWall's own score, not a certificate from Deluxe. CompanyWall also shows 2025 revenue (~19.7 k EUR): internal context only (very small solo business), never publish. | VERIFIED (as CompanyWall data) | https://www.companywall.si/podjetje/filipovic-alja-sp/MM79oFhY |
| Opening hours | not on site, not on Facebook (logged-out). Only: rental "Dnevni najem: 8.00-18.00" | MISSING (business hours) | cenik |
| Team | only the owner is named; the 16 "team" posts in the sitemap (George Emily, Naila Jackson...) are theme-demo placeholders, not her staff | VERIFIED (demo) | https://cistilniservis-deluxe.si/carpetx_team/george-emily/ |

## What they do (own wording, shortened)
- **Home headline (verbatim, in slider; there is no `<h1>`):** "Izkušnje s čiščenjem bogatimo vsakodnevno - naše stranke so vir naše inspiracije". Slides: "Vaše zadovoljstvo je naše poslanstvo / Kakovost in zaupanje postavljamo na prvo mesto" · "Kaj nudimo? / Čiščenja na tedenski, 14-dnevni ali mesečni ravni, globinsko in generalno čiščenje" · "S čim čistimo? / Pri čiščenju uporabljamo profesionalna čistila ter pripomočke". CLAIM.
- **Meta description:** "Vaše zadovoljstvo je naše poslanstvo! Nudimo čiščenja na tedenski, 14-dnevni, mesečni ravni in generalna čiščenja. Kakovost in zaupanje postavljamo na 1. mesto." og:description adds: "Uporabljamo EKO ČISTILA." CLAIM (no brand or Ecolabel proof anywhere).
- **Footer about:** "Vaše zadovoljstvo je naše poslanstvo. Kakovost opravljene storitve in zaupanje postavljamo na prvo mesto." and "ZAKAJ BI NAJELI NAS: Odlikujejo nas naša zanesljivost, vrhunska odzivnost, natančnost, prilagodljivost, odgovornost". CLAIM.
- **Services, three groups on home (https://cistilniservis-deluxe.si/):**
  1. "osnovno čiščenje" (dnevno, tedensko, 14-dnevno, mesečno; bivalni in poslovni prostori): "Brisanje prahu z dostopnih površin (okenske police, police, ...)", "Čiščenje kuhinje (korito, čiščenje zunanjih delov kuhinjskih elementov)", "Čiščenje sanitarij (umivalniki, WC školjka, pisoarji ogledala, pipe, steklene površine)", "Ometanje pajčevin", "Sesanje in pomivanje talnih površin".
  2. "GLOBINSKO ČIŠČENJE" (oblazinjeno pohištvo): sedežne garniture, vzmetnice, preproge, itison, tapison, oblazinjeni stoli, avtomobilski sedeži.
  3. "Generalno ČIŠČENJE" (novogradnje, adaptirani objekti, pred vselitvijo ali po selitvi): as osnovno + "Čiščenje oken", "Čiščenje zunanjih žaluzij", "Čiščenje notranjosti hladilnika", "Čiščenje notranjosti pečice", "Čiščenje kuhinjske nape", "Čiščenje notranjosti pomivalnega stroja". Each with button "Pošlji povpraševanje".
- **Service posts (https://cistilniservis-deluxe.si/nase_storitve/, /carpetx_service/...):**
  - Tedensko / 14-dnevno: "Vaše bivalne ali poslovne prostore čistimo tedensko ali enkrat na 14 dni. Čiščenje obsega: vlažno in suho brisanje vseh dostopnih površin · čiščenje sanitarij · sesanje tal, vlažno brisanje tal · menjava vrečk za smeti ter izpraznitev košev · odnašanje smeti. *Čiščenje opravimo v skladu z željami stranke s predhodnim ogledom prostorov".
  - Mesečno: "Periodično čiščenje bivalnih ali poslovnih prostorov na 4 tedne obsega:" same list.
  - Generalno: same list + "čiščenje steklenih površin, luči · temeljito čiščenje pohištva (zunanjih ali notranjih delov) · čiščenje težje dostopnih mest. *Generalno čiščenje opravimo v skladu z željami stranke s predhodnim ogledom prostorov".
  - Intro on /nase_storitve/: "Kakovost in zaupanje postavljamo na prvo mesto, zato lahko rečemo, da je vaše zadovoljstvo naše poslanstvo. Nudimo čiščenja na tedenski ali mesečni ravni ter generalna čiščenja, po dogovoru pa oblikujemo tudi individualno ponudbo."
  - Home list "NUDIMO VAM": "OSNOVNO ČIŠČENJE (dnevno, tedensko, 14-dnevno, mesečno) · GLOBINSKO ČIŠČENJE (oblazinjeno pohištvo) · GENERALNO ČIŠČENJE (novogradnje, adaptirani objekti, pred vselitvijo ali po selitvi · Čiščenja BIVALNIH in POSLOVNIH prostorov · brezplačno svetovanje · podpora 24/7".
- **Machine rental (second business line; distinctive):** "NAJEM ČISTILNIH NAPRAV: Profesionalni globinski sesalnik Puzzi 10/1 ... čiščenje preprog, ... oblazinjene površine s pomočjo razpršilno-ekstrakcijske metode"; 40 eur/dan, varščina 150 eur, 1 l čistila 5 eur, dostava 0,50 €/km, "Možen tudi dolgoročen najem". Written terms: https://cistilniservis-deluxe.si/splosni-pogoji/ (+ PDF `Splosni-pogoji-najema-cistilnih-strojev-1.pdf`). Promoted by their own banners "GLOBINSKO ČIŠČENJE ... DNEVNI NAJEM NAPRAVE" (2023-11 and 2024-03). VERIFIED (cenik) .
- **Process:** "predhodni ogled prostorov", inquiry via the web form ("Kontaktirajte nas preko spletnega obrazca in v najkrajšem možnem času vam bomo odgovorili oz. posredovali brezplačni informativni izračun"). No stepped process → DEFAULT 3 steps with these real inputs. Real price drivers (cenik): "Na dejansko ceno vpliva velikost prostora, obseg storitev, pogostost storitev, stopnjo umazanije, lokacije."
- **Areas served:** no town list or radius on the site. Base Lukovica (between Ljubljana and Domžale; Facebook title says "Domzale"). Named clients are in Ljubljana (The Hotel Ljubljana, Temida d.o.o. Ljubljana, Vrtec Mehurčki – Enota Moste) and Domžale (Karate klub Domžale). MISSING otherwise.
- **Equipment / products:** professional cleaners and tools (CLAIM, no brands). Only named machine: Kärcher Puzzi 10/1 (their rental machine; manufacturer product photo on cenik) and a Kärcher steam cleaner image used in the 2024-04 media (manufacturer shot, not shown as their kit). Blog recommends "profesionalno čistilo za vodni kamen" (no brand). No vehicle info.
- **Customers they name:** bivalni (homes, apartments for rent: Drive Caffe Apartments, blog "Čiščenje apartmajev"), poslovni (offices), hotel, kindergarten, sports club, pizzeria. 
- **Values/claims (all CLAIM):** zanesljivost, vrhunska odzivnost, natančnost, prilagodljivost, odgovornost; "Kakovost in zaupanje na prvo mesto"; "brezplačno svetovanje"; "podpora 24/7" (unsupported: no 24/7 contact exists, only one mobile number); "EKO ČISTILA". Customers repeat the same words (prilagodljivi, zanesljivi, zaupanja vredni), which is the strongest real positioning: flexible about timing, trustworthy, quiet in the workplace.
- **Referral offer (their own graphics, 2022):** "PRIPOROČAJTE NAS PRIJATELJU IN SI ZAGOTOVITE I BREZPLAČNO ČIŠČENJE" and "Naše stranke radi razvajamo, zato smo se odločili, da vam podarimo i brezplačno čiščenje". CLAIM, 2022, terms unknown: do not reuse without asking.
- **Blog "Nasveti" (9 posts, 2021-12 to 2024-09):** maslenke krpe, odstranjevanje vodnega kamna (their own procedure with 0,6 l vode : 0,4 l čistila), alkoholni kis, urinski in vodni kamen (own before/after photos), kako učinkovito očistiti hišo, zakaj najeti čistilni servis, čiščenje apartmajev, ekološka čistila, nano gobica. Useful for FAQ-style facts and a "znanje" tone; shows hands-on expertise (limescale, apartments).
- **Distinctive:** (1) machine rental + deep cleaning of upholstery/mattresses/car seats with an extraction machine, with a full per-item price list; (2) published price list (rare in the trade); (3) flexible out-of-hours cleaning, praised by a client; (4) clients include a hotel, a kindergarten, public-figure households (see References).

## Prices (https://cistilniservis-deluxe.si/cenik/, "INFORMATIVNI CENIK STORITEV", updated 2026-09-18) VERIFIED, company's own list
| Service | Price |
|---|---|
| generalno čiščenje prostorov | 5-7 eur/m2 (zajema tla, prah z dostopnih/manj dostopnih mest, površine od zunaj, vodni in urinski kamen, pajčevine; kopalnica, kuhinja itemised) |
| čiščenje oken | 3,7 eur/m2 |
| čiščenje zunanjih žaluzij | 7,5 eur/m2 |
| notranjost hladilnika / pečice / nape / pomivalnega stroja | 30 / 35 / 40 / 20 eur |
| Najem Puzzi 10/1 | 40 eur/dan (8.00-18.00), 1 l čistila 5 eur, varščina 150 eur, dostava 0,50 €/km |
| Globinsko, osebno vozilo | 5 sedežev 50 €; 1 sedež 20 €; zadnja klop 30 €; tepihi 3 €/kos; prtljažnik 20 € |
| Sedežna garnitura | do 3 sedeži 100 €; kotna L 130 €; kotna U 150 € |
| Vzmetnice | 90x200: 50 € (enostransko) / 75 € (dvostransko); 140x200: 60 / 90 €; 160x200: 70 / 110 €; 180-200x200: 90 / 125 € |
| Stoli | sedišče 12 €/kos; sedišče + naslonjalo 16 €/kos; fotelj 30 €/kos |
| Talne tekstilne obloge | do 20 m2: 7 €/m2; 21-200 m2: 6 €/m2; nad 200 m2: 5 €/m2 |
| Minimum | "Minimalen znesek računa za obisk na domu je 60 eur" |
Note on the page: "Na dejansko ceno vpliva velikost prostora, obseg storitev, pogostost storitev, stopnjo umazanije, lokacije." Whether prices include VAT is not stated (she is not a VAT payer).

## References claimed (https://cistilniservis-deluxe.si/reference/, all CLAIM, no logos, no descriptions, no dates)
Poslovni prostori / businesses (list, verbatim): Ilirija d.o.o. · The Hotel Ljubljana · Picerija Kapra · Filip Pesek – Marketinška Agencija, FP Research d.o.o. · Hiša na travniku – Hiša športa · Karate klub Domžale · Vrtec Mehurčki – Enota Moste · CIM, podjetje za trgovino d.o.o. · Temida podjetje za računalniški inženiring d.o.o. · Geotočka, geodetsko svetovanje in storitve d.o.o. · Drive Caffe Apartments · Aktivno s Tjašo.
"Čiščenje bivalnih prostorov:" (named private/public figures, verbatim): Nastja Kramer Pesek (Malinca.si) · Sara Rutar (zmagovalka MasterChef Slovenija) · Ana Žontar Kristanc (Aninakuhinja.si) · Rosvita Pesek (novinarka, TV voditeljica) · Maja Mihalinec Zidar (atletinja) · Ana Vezovišek (Vezovišek@partnerji) · Uroš Bitenc (Radio 1).
Flags: the home-client names are private persons: confirm with Alja that she may use each name before showing them. Only Nastja Kramer Pesek (testimonial) and the business testimonials are shown with a quote. Business names are claims, confirm.

## Testimonials / quotes (verbatim; all shown by the company itself, as posts at /carpetx_testimonials/<slug>/ and in the home "Kaj o naših storitvah menijo drugi?" slider; post dates = date published on the site)
1. Temida d.o.o. Ljubljana (poslovni, post 2021-04-16): "Kakovost čiščenja pri čistilnem servisu Deluxe je odlična. Svoje delo opravljajo strokovno, zanesljivo in prijazno. Najpomembneje je, da jim lahko zaupamo in da se radi odzovejo na naše želje in potrebe. ”" (Reference page: "Temida podjetje za računalniški inženiring d.o.o.") https://cistilniservis-deluxe.si/carpetx_testimonials/temida-doo/
2. Stanka (dom, 2022-02-18): "Že leta zelo dobra izkušnja z naročilom čiščenja. Ogromno pomeni, ker lahko zaupam in ker so vse bistvene zadeve urejene kot poprej dogovorjeno. Kopalnica se spet sveti, vodni kamen odstranjen, prah pobrisan. Smo družina, kjer vedno zmanjka časa in taka zanesljiva pomoč je res dragocena." https://cistilniservis-deluxe.si/carpetx_testimonials/stanka/
3. Nataša Gostinčar Petre, Never2Late4You (2022-03-07): "top zadeva, top storitev … in zame top rešitev!" https://cistilniservis-deluxe.si/carpetx_testimonials/natasa-gostincar-petre/
4. Zinka (2022-03-15): "Hvala za vse. Prav prijetno je priti domov. Zagotovo se bom še obrnila na vas." https://cistilniservis-deluxe.si/carpetx_testimonials/zinka/
5. Nastja Kramer Pesek (2022-05-26; Reference page: Malinca.si): "Hitri , učinkoviti, zaupanja vredni. Tolk vesela, da sem hitro našla zamenjavo." https://cistilniservis-deluxe.si/carpetx_testimonials/nastja-kramer-pesek/
6. Filip Pesek, CEO at FP Marketing agency (2023-02-16; Reference page: "FP Research d.o.o."): "S sodelovanjem s čistilnim servisom Deluxe smo izjemno zadovoljni, saj svoje delo opravljajo kvalitetno in odgovorno. Zaradi občasnih dogodkov v podjetju je potrebno, da se čiščenje izvede v času izven dogovorjenih terminov, kar pa iz njihove strani še nikoli ni predstavljalo nobene težave, saj so prilagodljivi in vredni zaupanja." https://cistilniservis-deluxe.si/carpetx_testimonials/filip-pesek-ceo-at-fp-marketing-agency/ (note: title says "FP Marketing agency", reference page says "Marketinška Agencija, FP Research d.o.o.": confirm the exact name)
7. Geotočka d.o.o. (2023-03-24): "S čistilnim servisom DELUXE sodelujemo že nekaj mesecev. Poslovni prostori so vedno skrbno očiščeni in med njihovo prisotnostjo delovni proces ni moten. Imajo zelo korekten odnos, so zelo zanesljivi, prilagodljivi, odgovorni ter zaupanja vredni. Priporočamo sodelovanje z njimi." https://cistilniservis-deluxe.si/carpetx_testimonials/geotocka-d-o-o/
8. Nik (2025-07-11): "Vau Alja, izgleda kot novo! 😉 Hvala lepa 😉" https://cistilniservis-deluxe.si/carpetx_testimonials/nik/
9. Lidija (2025-07-11): "Mama je zelo zadovoljna, ker ima sedaj generalno očiščeno stanovanje." https://cistilniservis-deluxe.si/carpetx_testimonials/lidija/
10. The Hotel Ljubljana (2026-02-04): "V imenu ekipe The Hotel Ljubljana bi se ti rada iskreno zahvalila za dosedanje delo in odlične storitve čiščenja. Z delom smo bili zelo zadovoljni." https://cistilniservis-deluxe.si/carpetx_testimonials/the-hotel-ljubljana/
11. Nina (2026-03-17, newest, not in the home slider, only as post): "Zahvaljujem se vam za vso pomoč v teh letih, ko smo jo res potrebovali. Hvala še enkrat." https://cistilniservis-deluxe.si/carpetx_testimonials/nina/
Categories on the site: poslovni-prostori, stanovanjski-prostori. 5 are from businesses (Temida, Filip Pesek/FP, Geotočka, The Hotel Ljubljana; Nataša/Never2Late4You is a small brand), 6 from private persons (3 with surname or brand, 3 first name only). Quote 6 (flexible out of hours), 7 (does not disturb work) and 2 (agreed things done as agreed, family without time) are the most selling. Do not edit or "improve" any (the typos "Hitri ," and "Tolk" are theirs).

## Certificates, standards, awards
- None found. No ISO, no certificate, no award, no membership on any page. 
- Warning: the demo page https://cistilniservis-deluxe.si/steam-cleaning/ (theme leftover, still public and in the sitemap) says "Each CleanNet® certified operator...", "100% Guarantee Cleaning", "15+ Years Experiences", "24/7 Alltime Supporting", "Pridobi 50& popusta na katerokoli storitev!": template filler, NOT Deluxe claims. Never use.
- `2021_04_ecolabel.jpg` (EU Ecolabel logo, theme/blog stock in the media library) is not on any page and is not a certificate of theirs. "EKO ČISTILA" in og:description is an unproven claim.
- CompanyWall "Certifikat bonitetne odličnosti 2026 / AAA" is a credit-rating badge of a third party about the business, not a quality certificate.

## Numbers they publish
| Number | Where | Status |
|---|---|---|
| Registered since 1. 7. 2017 (about 9 years 5 months at 2026-12-10) | privacy policy + Bizi + CompanyWall | VERIFIED (registration date; the site itself never states years of experience) |
| Prices (see table), minimum 60 € per home visit, rental 40 €/dan | cenik | VERIFIED |
| 12 named business references + 7 named household references | reference | CLAIM |
| 11 testimonials (earliest 2021-04, latest 2026-03) | testimonial posts | VERIFIED (shown) |
| "podpora 24/7", "brezplačno svetovanje" | home | CLAIM (24/7 unsupported) |
| Number of clients, employees, m², years of relationships, response time | none | MISSING |

## Assets
Honest verdict: **8 real photos of their own work exist, all "process" shots (before/after of limescale and an oven rack), none of team, premises, vehicles, equipment in use or finished interiors.** Everything else photographic is stock (the live hero is a stock mop-and-bucket image) or leftover images from the purchased WordPress theme "CarpetX" (demo portraits, carpet/vacuum photos, the "CarpetX" logos). Real photos that are good enough for a hero: **0**. Usable as a gallery/"prej-potem" element: **3** (faucet, oven rack, plus the best toilet pair if the client agrees; the toilet shots are phone photos of dirty/clean sanitaryware, low appeal). Plan: ask Alja for new photos (team, vehicle, Puzzi machine in use, finished rooms/hotel); otherwise generated/stock fallback per RULES.md, flagged.

All paths under `sites/deluxe/research/assets/`. Source URL root: `https://cistilniservis-deluxe.si/wp-content/uploads/` (written `…/`). "Live" = used on a current public page on 2026-12-10.

### A. Real photos of their work (REAL)
| File | Source URL | Size | What it shows | Quality | Use |
|---|---|---|---|---|---|
| `real/2022_03_KAKO-ODSTRANITI-VODNI-KAMEN.png` | …/2022/03/KAKO-ODSTRANITI-VODNI-KAMEN.png (post "Kako odstraniti vodni kamen?" cover) | 1070x700 | Black faucet before (limescale-covered) / after (clean), with pink brush headline "KAKO ODSTRANITI VODNI KAMEN?" baked in | Clear phone photo, strong before/after, text baked in (crop it away or rebuild) | BEST: before/after slider or "Vodni kamen" proof tile; crop out the title |
| `real/2022_03_20220313_203940_0000.png` | …/2022/03/20220313_203940_0000.png (media id 2751, 2022-03-14, not on a live page) | 1200x1200 | Oven rack "PREJ" (rust/grease spots) and "POTEM" (clean), Canva collage with serif PREJ/POTEM labels | Clean and clear, collage style | Gallery/before-after tile for pečica (a priced service: 35 €) |
| `real/2022_11_Untitled-design-1.png` … `-6.png` (6 files) | …/2022/11/Untitled-design-1.png … -6.png (blog "Urinski in vodni kamen – velika nadloga", live) | 900x900 each | Close-ups of a toilet bowl: scale line / ring / dark stain before and clean after, foam of the acid in no. 4-6 (post caption: "1. in 2. slika: Pred čiščenjem in po čiščenju", "Slika 5: Prikaz delovanja - penjenja solne kisline") | Phone photos, honest but unappealing subject; they show real hard-scale removal | Optionally one pair (e.g. -4 vs -6, or -2 pair) in a before/after element on a "trdovratni vodni kamen" row; not for hero |

### B. Logos / brand graphics (theirs)
| File | Source URL | Size | What | Use |
|---|---|---|---|---|
| `logo/logo-deluxe-vector.svg` (= `site/2024_08_LOGO-DELUXE-CB-1.svg`) | …/2024/08/LOGO-DELUXE-CB-1.svg (media id 3104, 2024-08-22, Inkscape, A4 page, true vector paths) | 210x297 mm page, logo in the top third | Current logo: black geometric "Deluxe", "ČISTILNI SERVIS" beneath, small roof/house with two windows and a wave line with sparkles above | Best logo: vector, monochrome black. Trim viewBox to the logo area before use |
| `logo/logo-deluxe-vector-render-transparent.png` | rendered by me from the SVG, trimmed (transparent) | 2039x1120 | same | Big crisp raster of the current logo |
| `logo/logo-deluxe-512x257-transparent.png` (= `Logo-Deluxe-splet.png`, live header logo) | …/2024/08/Logo-Deluxe-splet.png | 512x257 | same logo, transparent | Fallback |
| `logo/logo-deluxe-500x250-white.png` | …/2024/08/Logo-obrezan.png | 500x250 | same on white | Fallback |
| `site/2024_08_Logo-Deluxe-512x512-transp.png` | …/2024/08/Logo-Deluxe-512x512-transp.png | 512x512 | same, square (used for site icon family) | Favicon source |
| `logo/old-logo-pink-brush-900x900.png`, `-500x500.png` | …/2021/12/deluxe-logo.png, Logo-cistilni-servis.png | 900x900, 500x500 | OLD logo (2021-12): brush script "Deluxe" on a pink brush stroke, "ČISTILNI SERVIS" | Replaced in 2024. Still used as og:image / JSON-LD logo (cropped 512x512 `2021_12_cropped-Logo-cistilni-servis-2.png`, 61 pages). Pink brush also appears on blog covers: their older palette. Do not mix with the new black logo unless asked |
Brand colours: current logo is pure black on white (no colour); older identity = black + pink (#e8a6d0-ish). Blog graphics use hot pink/magenta, light blue and mustard yellow. No official palette exists: design needs to supply one.

### C. Their own promo graphics (text on stock imagery; not photos of work)
| File | Size | What | Note |
|---|---|---|---|
| `site/2024_03_GLOBINSKO-CISCENJE-2.png`, `-4.png`, `-6.png` (media 3061/3065/3067) | 1168x426 | "GLOBINSKO ČIŠČENJE: sedežnih garnitur, vzmetnic, preprog, itisona, tapisona, oblazinjenih stolov, foteljev, avtomobilskih sedežev. DNEVNI NAJEM NAPRAVE" with two Kärcher Puzzi manufacturer photos | Banners for the rental. Product photos are manufacturer images |
| `site/2023_11_NOVO-V-PONUDBI.png`, `-1.png` | 1168x426 | "NOVO V PONUDBI. GLOBINSKO ČIŠČENJE sedežnih garnitur, vzmetnic, preprog, itisona, tapisona, avtomobilskih sedežev", yellow panel + Puzzi | Dates the start of deep cleaning/rental: Nov 2023 |
| `site/2022_03_VASE-PRIPOROCILO-NASE-DARILO.png`, `2022_03_Untitled-design-2022-03-18T133205.732.png`, `…732-1.png`, `2022_05_20220511_030258_0000.png` | 1168x426 / 1070x700 | referral-offer and "Naše stranke radi razvajamo ... brezplačno čiščenje" banners over stock | Terms unknown |
| `site/2022_01_banner-cistilni-servis.png` | 1168x426 | "Vaše zadovoljstvo je naše poslanstvo" over stock bucket/sponges | Slogan graphic |
| `site/2024_04_d0-1-34-1200x1200-1.webp` (1200x1200), `2024_04_d0.jpg` (1600x1600) | | Kärcher Puzzi 10/1 and a Kärcher steam cleaner kit, manufacturer product shots on white | Not their photos; the Puzzi image is on the cenik page |
| Client logos used as testimonial avatars: `site/2021_04_Untitled-design-8.png` (Temida, 225x225), `2022_03_testimonial-NGP.png` (Never2Late4You, 200x200), `2022_05_images.jpg` (Nastja Kramer Pesek, 225x225), `2023_02_Untitled-design-7.png` (Filip Pesek, 225x225), `2023_03_Untitled-design-9.png` (Geotočka, 225x225), `2026_02_Untitled-design-26.png` (The Hotel Ljubljana, 81x81) | | small third-party logos (CLAIM; clients' trademarks, confirm permission) | Quality low (≤225 px) |

### D. Stock photography the company uses (NOT their work; counts as stock)
Live on home: `site/2024_08_Untitled-design-20.png` (1168x426, hero: mop on parquet + bucket with gloves; Canva stock) and the blog-card thumbs `2024_08_20240824_131058_0000.png` (1070x700 white attic bedroom), `2024_09_Untitled-design-24.png` (lemon, vinegar, soda), `2024_09_Untitled-design_20240907_142655_0000.png` (melamine sponge). Blog/other stock (all 1070x700-1920x600): `2021_04_blog-*.jpg`, `banner-*.jpg`, `news-*.jpg`, `service-*.jpg`, `ser-07/08.jpg`, `2021_04_2*.jpg`, `3*.jpg`, `4*.jpg`, `5.jpg`, `1-1.jpg` (people vacuuming/mopping), `2021_04_vodni-kamen-blog.jpg`, `soda-kis-blog-5.jpg`, `radiatorji-featured.jpg`, `2021_05_bg-slider-img1/2/3.jpg` (smiling cleaners, steam on carpet), `2021_09_10.jpg` (floor polisher, 1070x700), `2021_09_6.jpg` (server racks, 513x994), `2021_12_blog-slika-postelja.jpg`, `pisalna-miza-*.jpg`, `ANTISTATICNE-1.png` (stock + their text), `2022_02_*`, `2022_03_Untitled-design-*`, `2022_07_*`, `2022_08_*`, `2022_10_*` (woman with duster), `2022_11_oilet.png`, `2022_07_oilet.png` (white toilet on dark), `2024_08_Untitled-design-22.png` (house with lawn), `-23.png` (cleaning caddy), `2024_09_*`. Several carry visible stock look (smiling models). Fallback only, flag in HANDOFF.
### E. Theme (CarpetX) leftovers, never theirs
`site/2021_04_testi-thumb-*.jpg` (stock portraits 71-90 px), `2021_04_logo-2.png`, `2021_06_logo.png`, `2021_10_bold-*-logo.png`, `2021_06_*logo.svg`, `2021_10_logo.svg` (CARPETX logos), `2021_04_woocommerce-placeholder.png`, `2021_04_testimonial-2-icon_website.png` (generic avatar), `2021_05_bg-shapes-2.jpg`, `2021_09_pattern-19/20.png`, `2021_04_ecolabel.jpg` (EU Ecolabel logo, unused), the 16 `carpetx_team` demo posts and `t9.jpg`-style images (referenced by team posts, not downloaded) and 15 English `carpetx_project` demo posts (Carpet/Deep/Steam/Soft/Dry/House/Bathroom Cleaning ... with images `2021_04_2*.jpg`, `3*.jpg`).
Total files: 148 originals in `site/` (2 PDFs/SVGs included), 8 copied to `real/`, 6 to `logo/`.

## Current site defects worth fixing
- No `<h1>` on the home page; slider text is the headline. og:title duplicates the name ("Čistilni servis Deluxe Čistilni servis Deluxe"). og:image/logo in JSON-LD is the OLD 2021 pink logo, not the current black logo.
- Theme demo content is live and indexed: `/steam-cleaning/` (English, lorem ipsum, "CleanNet® certified", "15+ Years Experiences", "50& popusta"), 16 `carpetx_team` posts with foreign demo names, 15 English `carpetx_project` posts, 4 `carpetx_faqs` posts in lorem ipsum, `carpetx_service` "Carpet Cleaning"/"Rug Cleaning" with lorem, WooCommerce `/cart/` page, home slider toggles "Monthly / Yearly", Next/"Read More"/"Click here" in English, "Home" breadcrumb.
- Phone is not a `tel:` link anywhere, e-mail not `mailto:`; phone printed in two groupings (41 589 719 vs 41 58 97 19). Footer "2021 - 2022, vse pravice pridržane" (stale).
- All photos are stock; the only real photos sit in blog posts or unused media. No photo of Alja, team, vehicle or the Puzzi machine in use.
- Reference list is plain text, no logos, and names private individuals (celebrities) without any context; the reference page also embeds only 3 quotes of the 11.
- Unsupported claims: "podpora 24/7", "EKO ČISTILA", "vrhunska odzivnost". Mixed address (with/without "Prevoje pri Šentvidu"). Cenik states no VAT status and the text has typos ("stopnjo umazanije"). Two legal pages are linked in the footer (politika zasebnosti, splošni pogoji = machine-rental contract text): per platform rules no legal text or links may appear in the preview.
- Site has a contact form and cookie banner (GDPR plugin); preview must not.
- Blog posts are generic tips (some AI-style and promoting "prepričani 100%"): fine as source of facts, not as copy.
- No opening hours, no service area, no process steps, no price on the home page though a full price list exists on /cenik/.

## MISSING
- Opening hours / response-time promise; service radius and towns served beyond Lukovica/Ljubljana/Domžale references.
- Number of staff (only the owner named), headcount, vehicles, equipment brands (besides Kärcher Puzzi rental), cleaning products used, proof for "eko čistila".
- Any certificate, insurance statement, award or membership.
- Real photos of the team, Alja, vehicle, premises, finished work, machine in use; video. (Only the 8 before/after process shots exist.)
- Facebook/Google reviews and rating (not readable logged-out); Facebook page content, cover, gallery, posts; Instagram.
- Years in business claimed by the company itself (registry: since 2017-07-01); client logos with permission; which sites/frequency are cleaned for each reference; permission to name the household clients (celebrities).
- VAT wording of prices; whether the referral offer is still valid; whether "podpora 24/7" is real.
- Vector of the older pink logo; official brand colours.
