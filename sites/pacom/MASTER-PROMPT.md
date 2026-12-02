# MASTER PROMPT: Pacom preview website (single page, pacom.spletne.com)

You are a senior design-engineer building ONE long, finished-looking landing page, a free *preview* that Spletne.com shows to a prospective client to win the redesign order. A stranger must want to buy it on sight, and the client's owner must recognise their company in every line. Read this whole brief before writing code. Everything you need is in this file plus `sites/pacom/RESEARCH.md` (evidence, sources) and `sites/pacom/research/assets/` (client images, `ASSETS.md`). You do not need to ask anyone anything; where data is missing, build to degrade and log it in `HANDOFF.md`.

---

## 0. Ground rules (read first)

1. **Truth over polish.** Every statement about the client comes from Section 2 or the copy deck in Section 5. Do NOT invent: statistics, certifications (no ISO), awards, prices, response times, guarantees, client names, team members, opening hours, the name of a director. The numbers allowed on the page are exactly: "od 1990", "850+", "22", "15 dni" (plus "20 let", "30 let", "3 sodelavke", the years 1995/2005 and the other figures that sit inside the verbatim sentences of Section 5). No animated counters.
2. **A sensitive fact (Section 2.6).** The company's long-time director died in January 2026. The page never names her, shows her photo, quotes her, or carries a memorial banner. Do not "fix" this by adding a director quote. Speak as "mi / Pacom" in the plural voice. Sober, warm, unhurried tone throughout; no jokes, no exclamation marks anywhere.
3. **Slovenian only.** Native-quality formal "vi" (Section 5 is final copy; do not paraphrase it, only fix typos you are certain of). No English on the page; no `lang` switcher. Field labels in `content.ts` are English (admin), the default values Slovenian.
4. **This is a preview, not a product.** Single page `src/app/page.tsx` composed of section components, in-page anchors for navigation, no sub-pages, no blog, no legal pages or legal links, no cookies banner, no analytics, nothing that posts data anywhere. The inquiry form builds a `mailto:` link (Section 5.9).
5. **Distinct from the other previews.** Klingroup (sober editorial + reference map, Newsreader/Instrument Sans) and v-servis (glass-wipe canvas hero, Fraunces/Hanken Grotesk) already exist. Pacom's identity is the signed **delovni nalog** (work order). Do NOT build a map, a glass wipe, a Fraunces/Newsreader/Instrument/Hanken/Inter look, or a hero with floating cards of sparkles.
6. **No placeholders ship.** No lorem, no `href="#"`, no empty buttons, no filenames as alt text, no `TODO`. Every link goes somewhere real (an anchor on the page, `tel:`, `mailto:`, or the one Facebook URL in 2.2).
7. **Platform rules in Section 6 are non-negotiable** (they come from the repo's `CLAUDE.md`). If this brief and `CLAUDE.md` ever disagree, `CLAUDE.md` wins; log the difference in `HANDOFF.md`.
8. Work only in `sites/pacom/` on the current branch `feat/site-pacom` in the worktree `/media/haz/New Volume/Work/boutique/worktrees/pacom`. Never cd into or edit `/media/haz/New Volume/Work/boutique/platform` or other worktrees. Scratch files go to `/tmp/claude-1000/-media-haz-New-Volume-Work-boutique/c80b53c1-9037-44d4-96e6-0c70c347cf47/scratchpad/pacom/`.

---

## 1. Project goal, audience, conversion

**Company:** Pacom d.o.o., a cleaning service in Novo mesto (registered 1990, about 22 staff, SKD 81.210). Their current WordPress site is bloated and dated, the home page is a memorial notice, and it hides the company's real strength: documented, signed, pay-for-work-done cleaning by a stable team.

**Goal of the page:** make a visitor say "these are people I can hand my keys to" and send a *povpraševanje* in under a minute.

**Primary conversion:** "Želim ponudbo": the work-order builder (5.9) that opens a pre-filled e-mail to `info@pacom.si`, and click-to-call `051 421 837`.
**Secondary:** read the proof (references, testimonials, team) and the working method.
**Not a goal:** recruitment (there is no careers content), price shopping (no prices exist).

**Audience (in order):**
1. Office, shop, lab and warehouse managers in Novo mesto and the Dolenjska/Posavje region (Acer, DS Smith, LON, Malkom, a medical diagnostic centre, a law office, a housing company are on the reference list).
2. Households (Trebnje testimonial; the company says it is "prva izbira mladih družin").
3. Building managers and owners with stairwells; developers and owners after construction or renovation.

**Feeling to create:** a long-established local firm that keeps records, keeps its word, and sends the same trusted people. Warm, orderly, a little old-fashioned in the best way (paper, ink, signature), never corporate-global, never "bubbles and sparkles".

---

## 2. Client facts (source of truth)

Evidence and URLs are in RESEARCH.md. Status: V = verified from primary source, C = company's own claim (published by them, we cannot independently verify), D = from business directory data.

### 2.1 Company
| Fact | Value | Status |
|---|---|---|
| Brand | Pacom (site name "Čistilni servis Pacom") | V |
| Legal name | Pacom d.o.o. (long form in Bizi: "PACOM trgovina in storitve Novo mesto d.o.o.") | V |
| Activity | Čistilni servis; SKD 81.210 splošno čiščenje stavb | V (Companywall) |
| Registered | 17.12.1990. Company wording: "že 30 let", "več kot 30 let", earlier "od leta 1990" | V / C |
| Size | about 22 staff (Companywall: 22.49 average in 2025) | D. Show "22" with the footnote in 5.3 and flag |
| Region | Dolenjska and Posavje; testimonials from Novo mesto, Trebnje; company vision "jugovzhodna Slovenija" | C |
| Positioning (own words) | "Kar se dogovorimo, to velja." "Zaupanja vredna ekipa." "Tradicija in družinsko podjetje." Paid by actual work, not flat rate. Signed delovni nalog, invoice 15 days. | C |
| Clients (own site) | Acer Novo mesto, DS Smith, LON, Malkom, Diagnostični center Bled, Škerlj (odvetniška pisarna), Zarja Novo mesto | V |
| Long relationships | "nekateri sodelujejo z nami že več kot 20 let"; Acer: "skoraj 30 let" | C |
| "850+ zadovoljnih naročnikov" | on their site since 2023 | C. Show static, with footnote |
| Memberships | Območna obrtno-podjetniška zbornica Novo mesto, BNI Situla | C |

### 2.2 Contact (use only these)
- Name on the page: **Pacom d.o.o.**
- Address: **Cankarjeva ulica 9, 8000 Novo mesto**; business unit **Šmihel 20, Novo mesto** (poslovna enota, V via Bizi, MŠ 5439752001)
- Phone: **051 421 837** (`tel:+38651421837`), named contact on their site: Sabina Pavlin (organizatorka dela)
- E-mail: **info@pacom.si** (also the privacy-policy contact on their site)
- Facebook: `https://www.facebook.com/PACOMcistilniservis/`
- Matična št. **5439752000**, ID za DDV **SI74443151** (published on their own privacy page; okay in a small footer line)
- NOT to be used: 0590 45096, 0590 33587, 073378691, 041 630 921, pacomnm@gmail.com (older/directory data).
- Hours: unknown, show none. Map: none (no third-party embeds).

### 2.3 Services (client's own naming, six items)
1. **Čiščenje poslovnih prostorov**: pisarne, trgovine, storitvene dejavnosti, skladišča; "strokovno, natančno, hitro"; individual approach, meeting first; no flat rate; discretion, transparency; advice on cost-effective cleaning.
2. **Čiščenje stopnišč**: večstanovanjske stavbe, poslovni objekti, parkirišča; mostly once a week; teraco (older), vinas plošče (scrubbed and coated), keramika.
3. **Redno čiščenje**: dnevno, večkrat tedensko ali mesečno; adapts to the client's schedule.
4. **Generalno čiščenje**: enkratno po dogovoru, also after beljenje, renovation of bathrooms/business premises, new builds. Checklist: ometanje pajčevine; pohištvo in delovne površine; vrata, stikala, vtičnice, parapetni kanali; stenska keramika; sanitarna oprema; talne površine.
5. **Čiščenje stanovanj**: Dolenjska and Posavje; same worker where possible, at least three workers know each home; work recorded in a "vpisni list".
6. **Čiščenje novogradenj**: after builders and adaptations, "od tal do stropa, od stopnišča do pohištva"; companies and private clients.

Do NOT list as services: likanje (ironing), globinsko čiščenje sedežnih garnitur, čiščenje oken kot samostojna storitev, razkuževanje, any "24/7" emergency cleaning (not in current copy; photos of ironing/upholstery/windows exist but the current menu does not claim them).

### 2.4 Working method and operating facts (verified, all on pacom.si)
- 5 steps on their site: Pogovor in svetovanje · Ogled na terenu · Načrtovanje dela · Izvedba del · Skrb za vzdrževanje.
- Client need not be present; keys may be handed over or workers let in; client is called to inspect before locking up.
- After work: worker writes description and time in the **delovni nalog**; client checks and signs; **invoice with 15-day payment term**; **always paid by actual work, never flat**.
- Staff employed for indefinite term; newcomers work alongside an experienced colleague before going alone; regular training.
- Cleaning time is always adapted to the client, also out of working hours.
- Textile floor coverings: office about once a year; home every 2-3 years.

### 2.5 Testimonials and employee voices (verbatim, as on their site; see 5.6 and 5.7)

### 2.6 Sensitive (never on the page)
Director Martinka Picelj died; funeral 12.2.2026; the company's site carries a memorial notice. Do not name, show, quote or reference her; do not reuse the line "Naše stranke ne izgubljajo časa ..." with an attribution. Do not download or use the files `Martinka-Picelj.jpg`, `...ekipa-5.jpg`, `...ekipa-10.jpg`, `Objava-Martinka-3.png`. Who leads the company now is unknown. Open question for the client (Section 9).

### 2.7 Defects of the current site to fix (the page must visibly outperform these)
Bot-verification interstitial on every automated request · WordPress/The7/WPBakery/Slider Revolution bloat, tracking (GA4, Meta Pixel, CookieYes) and Google Fonts from CDN · home page occupied by a memorial notice, no service hero · four competing CTAs and two long popup forms · footer address that runs "Cankarjeva ulica 9 / PE Šmihel 20" together · FAQ full of DIY tips (leather sofa, limescale) instead of buyer questions · superlatives ("najboljša izbira", "najljubša izbira ... v Sloveniji") · grammar slip "vse večje naročil" · outdated "Boniteta odličnosti 2022" badge · logo only as tiny low-res PNG, logo of an old version linking to a theme demo · inconsistent phone numbers in directories.

### 2.8 What we do NOT have (never fabricate)
Opening hours, price list, certifications, awards, insurance statements, response-time promise, equipment list beyond what photos show, customer counts other than "850+", team members other than the two published voices, current director, founding story, Šmihel unit's role, social proof beyond the 7 logos and 3 testimonials.

---

## 3. Reference sites: what to steal, what to avoid

| Site | Steal | Avoid |
|---|---|---|
| **cleaning.si** (Cleaning d.o.o., Ljubljana) | A call button and "Zahtevaj ponudbo" repeated at every scroll depth; services organised by building type | Badge soup, contradictory claims ("35 let" vs "15 let") |
| **klingroup.si** | Free site visit as the headline promise; calm, personal tone | Stock imagery, broken links |
| **demanatim.si** (Novo mesto, direct competitor) | Client references presented as a plain text list of real companies (shares DS Smith with Pacom) | Counters as proof ("579+", "230+") |
| **danteservis.si** | Concrete service list, named service area | Counters showing "0+" / "0%", two contradictory response times |
| **issworld.com** | A people-first slogan and honest photography of real staff; one calm card pattern | "Read more" links everywhere |
| **mitie.com** | One repeated CTA ("Let's talk"), confident plain-English headlines, operational photography | Corporate scale and mega-menu |
| **bidvestnoonan.com** | Restraint, sector tiles | Mega-menu |

Net direction: **a warm, paper-and-ink Slovenian craft-firm page** whose idea is documented work: where competitors shout "100 % garancija" and count clients, Pacom shows the actual signed work order and the same names doing the work. Nobody in the Slovenian field does this.

---

## 4. Creative direction

### 4.1 Concept: "Kar se dogovorimo, to velja" (what we agree, holds)
The whole page behaves like a **work order**. Pacom's real practice is that a worker writes what she did and how long it took in a *delovni nalog*, the client checks and signs, and only then is an invoice issued, for actual work, never a flat rate. That is a real, trust-building ritual and an unusual visual language for a cleaning firm. We translate it into design: sheets of paper with hairline ruling, ledger-numbered line items, ballpoint-blue ticks that appear as work is "recorded", a pen line that draws the signature, a rubber-stamp "Opravljeno po dogovoru", and a typographic seal "Pacom · Novo mesto · od leta 1990". Everything else stays quiet.

- **Mood:** warm paper, ink, a little lilac (the brand), orderly rules, craftsmanlike. Calm, dependable, human, 36 years in one town. Think printed delivery notes and a good stationery shop, not a SaaS landing page.
- **The idea in one line for the designer:** the page is the form they would hand you to sign.

### 4.2 Palette (derived from the logo and photos; flat colour, NO gradients; four hues)
Measured in the supplied files: logo lilac `#AB9ABF`, slate `#4B5568`, periwinkle `#7181A5`, sky `#0591C9` (live site headings and icons), uniforms periwinkle-lilac, cyan floor machine.

```css
:root {
  /* paper and ink (warm neutral + blue-slate neutral) */
  --paper:      #F7F5F1;  /* page background */
  --paper-2:    #EFEBE4;  /* alternate band, form sheet shadow side */
  --white:      #FFFFFF;  /* sheets, cards, logo plates */
  --ink:        #1E2233;  /* text, 14.5:1 on paper */
  --slate:      #4B5568;  /* secondary text, 6.9:1 on paper */
  --muted:      #5B6275;  /* captions, 5.6:1 on paper (never lighter) */
  /* brand violet (from the logo) */
  --iris-900:   #2A2347;  /* dark band (only one band + footer) */
  --iris-700:   #4E4380;  /* links, primary button, em in titles; 7.9:1 on paper, white on it 8.6:1 */
  --iris-600:   #5F5496;  /* hover, 6.0:1 on paper */
  --lilac:      #AB9ABF;  /* logo colour: rules on dark, fills, chips; NEVER text on light (2.4:1) */
  --lilac-200:  #DDD5E8;  /* tinted surface; ink on it 11:1 */
  --lilac-100:  #EEEAF4;  /* faint surface */
  /* ballpoint blue (from the icon colour) */
  --pen:        #056C99;  /* ticks, signature line, focus ring, text links on paper; 5.3:1 on paper, white on it 5.8:1 */
  --sky:        #0591C9;  /* graphic-only on paper (3.3:1, never text); on dark band 4.4:1 */
  --sky-300:    #5CC3EE;  /* text/focus on dark band (7.3:1 on `--iris-900`) */
  /* stamp: use --iris-700 at 85% opacity, not a new red */
  --rule:       rgb(30 34 51 / .16);
  --rule-2:     rgb(30 34 51 / .32);
}
```
Rules: ink text on paper/white/lilac-100/lilac-200; paper text on iris-900 (13.5:1), lilac-200 on iris-900 (10.3:1), lilac on iris-900 for rules and decorative text of 18px+ only (5.7:1). Primary button: `--iris-700` bg, white text, hover `--iris-600`, active `--ink`. Secondary button: transparent, 1.5px `--ink` border, hover bg `--lilac-100`. Run a contrast check on every text/background pair you ship; target AA (4.5:1, 3:1 for 24px+/large and for UI boundaries).

Four hues: blue-slate neutrals (ink, slate, muted), violet (iris, lilac), pen blue (pen, sky), warm paper. The violet is the client's own colour, used flat and with restraint (the platform blacklist on "purple gradients" is about generic AI gradients; here there are none).

### 4.3 Typography (two families, both OFL, self-hosted woff2, full Slovenian)
- **Display: Young Serif**, weight 400 only (a warm, slightly old-style, sturdy serif with the feel of 1990s Slovenian craft stationery). `@fontsource/young-serif@5.3.0`. Files: `files/young-serif-latin-400-normal.woff2` and `files/young-serif-latin-ext-400-normal.woff2`.
- **Text/UI: Schibsted Grotesk Variable**, weights 400-800. `@fontsource-variable/schibsted-grotesk@5.3.0`. Files: `files/schibsted-grotesk-latin-wght-normal.woff2` and `files/schibsted-grotesk-latin-ext-wght-normal.woff2`.
- **Č, Š, Ž are NOT in the `latin` file** (U+010C, U+0160, U+017D live in `latin-ext`, verified 2026-12-02). Each family needs both files. Copy the technique from `sites/klingroup/src/lib/fonts.ts` (read-only reference): four `localFont()` instances (`displayLatin`, `displayExt`, `textLatin`, `textExt`), each with `variable: "--ff-…"`, `display: "swap"`, `adjustFontFallback: false`, `preload: true`, and a CSS stack `font-family: var(--ff-display-latin), var(--ff-display-ext), Georgia, serif;` (text: `var(--ff-text-latin), var(--ff-text-ext), system-ui, sans-serif`) so č š ž fall through glyph by glyph. Young Serif has no italic and no bold: set `font-synthesis: none` on display text; the `em` in titles is NOT italic (`font-style: normal`), it is `--iris-700` with a `--lilac` underline (`text-decoration-thickness: .12em; text-underline-offset: .14em`); on dark `--lilac-200`.
- Where to get the files: `npm pack @fontsource/young-serif@5.3.0 @fontsource-variable/schibsted-grotesk@5.3.0` in a temp dir (not in the site) and copy the four woff2 into `src/fonts/`. Do not add either package as a dependency, do not link Google Fonts.
- **Headline and text size cap (platform rule, overrides any larger value in this prompt):** h1 max 64px, h2 max 40px, h3 max 28px at any viewport; lead and body text 16-18px, never above 18px. A hero headline takes at most about 3 lines at 1280px. Fluid `clamp()` values must respect these maxima. No oversized display type, except purely decorative glyphs.
- **Scale (fluid):**
  - `--fs-display: clamp(2.25rem, 1rem + 3.4vw, 4rem)` / lh 1.0 / ls -0.015em (hero h1 only)
  - `--fs-h2: clamp(1.75rem, 1.25rem + 1.6vw, 2.5rem)` / lh 1.05
  - `--fs-h3: clamp(1.3rem, 1.15rem + .7vw, 1.75rem)` / lh 1.2, Schibsted 650
  - `--fs-lead: 1.125rem` / lh 1.5
  - `--fs-body: 1.0625rem` / lh 1.62 (17px, never below 16 on mobile)
  - `--fs-small: .875rem` / lh 1.5
  - eyebrow: `.78rem`, Schibsted 650, `letter-spacing: .14em`, uppercase, color `--slate`; preceded by a 28px `--rule-2` line
  - ledger numerals: Schibsted with `font-variant-numeric: tabular-nums`, 650
- Headings: sentence case, no all-caps headlines, no gradient text. Slovene quotes „…“, en dash with spaces for dashes, non-breaking space between a number and unit (`22 sodelavcev` is fine with a normal space; use `&nbsp;` in "15 dni" and "d.o.o.").

### 4.4 Layout, grid, spacing, radii, elevation
- 12-column grid, content max-width **1240px**, page gutter `clamp(20px, 5vw, 64px)`, column gap 24px (16px under 640). Built mobile-first from 360px. Deliberate asymmetry: left column 5-7 cols of text, right column photo or sheet; sections alternate which side leads.
- Spacing scale (px): 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 112 · 160. Section vertical padding `clamp(72px, 10vw, 148px)`.
- Hairline ruling everywhere (`1px solid var(--rule)`), full-width rules between line items, none of the card-with-shadow-everywhere look.
- **Radii (deliberately uneven):** `--r-1: 2px` (inputs, chips, ticks boxes, sheets), `--r-2: 8px` (photos), `999px` only for the stamp and the seal. No rounded-everything.
- **Elevation:** one device, the **paper sheet**: `box-shadow: 0 1px 0 rgb(30 34 51 / .06), 0 14px 28px -16px rgb(30 34 51 / .35)`; two pseudo-sheets behind rotated ±1.2° (`transform` only) to read as a carbon-copy stack. No glows, no blurred coloured shadows, no glass.
- **Perforation:** the hero work-order card and the builder sheet end in a torn/perforated bottom edge made with `mask-image: radial-gradient(circle at 6px 0, transparent 4px, #000 4.5px) 0 100% / 12px 10px repeat-x, linear-gradient(#000, #000)` (static; verify in Chrome, Safari, Firefox; fall back to a straight edge if `mask` is unsupported).
- Dark band: exactly one full-width `--iris-900` section (closing CTA) plus the footer directly below it, so the two read as one dark landing.

### 4.5 Imagery: real photos, treated honestly
Use the client's own photography (it is genuinely good: real staff in lilac-periwinkle uniforms, a cyan floor scrubber, natural light). Do not recolour, duotone or filter the photos. Rules: radius `--r-2`, thin `--rule` outline, 1px `--white` inset border on the sticky service frame; never upscale a file beyond about 1.5x its pixel width at the displayed size (most are 1024 or 683 px: hero image max 640 CSS px wide; service frame max 460px). `next/image` with imported files, explicit `sizes`, per-photo focal point (Section 7). Where a photo is missing, `Photo` renders a **ruled-paper placeholder** (`--lilac-100` with 28px hairline rules and the label from content), never a broken image.

**Photo shot list for the client (to replace or extend, put in HANDOFF):**
| Slot | Ratio | Shot |
|---|---|---|
| Hero | 3:2 | The scrubber photo at 2400px+; alternatively a worker at a stairwell/lobby in daylight |
| Method | 4:5 | The real *delovni nalog* / *vpisni list* on a clipboard with a pen, hand in frame (this is the single most valuable new photo) |
| Services (6) | 1:1 | One per service at 1400px+: a business office after cleaning, a stairwell (teraco/vinas/ceramic), a regular-cleaning detail, general cleaning detail, a home, a new-build |
| Team | 16:10 | The team in aprons, 2400px+, with consent of everyone shown |
| Portraits | 4:5 | Optional: the organiser of work at the job; faces only with consent |
| Premises | 3:2 | The Šmihel business unit or the Cankarjeva office door (local roots) |

### 4.6 Signature elements
**A. The Delovni nalog (signature interaction): "Sestavite delovni nalog" builder** in the final section (5.9). A paper sheet on one side fills line by line as the visitor chooses chips (type of premises, kind of cleaning, frequency) and types place, name, phone. Each filled line is "written" (opacity + 6px translateY, 160ms), a ballpoint-blue tick appears, and when the minimum is complete the signature line draws (scaleX 0 to 1, 700ms) and the stamp "Pripravljeno" lands. The button then opens the visitor's mail client with the same lines pre-filled. It is also a real working tool and the only conversion path. Service rows in 5.4 preselect it ("Želim ponudbo" on row 03 sets Redno).
**B. The hero work order** (5.2): a small static-looking sheet overlapping the hero photo plays a 2.4s sequence once on load (three line items tick, signature draws, stamp lands). Identical vocabulary as A, so the visitor learns the gesture before using it.
**C. The seal** "Pacom · Novo mesto · od leta 1990" as an SVG text-on-circle (60-96px) in `--iris-700`, used once in the hero (beside the card) and once in the footer. No rotation animation.

### 4.7 Motion language
Fluid, deliberate, written-by-hand: things are "entered", not "bounced". **Only `transform` and `opacity`** are animated (no animating `height`, `clip-path`, `filter`, `stroke-dashoffset`; draw lines with `scaleX/scaleY` on a pseudo-element; ticks with `scale(.5 to 1)` + opacity).
- Easing `--ease: cubic-bezier(.22,.8,.24,1)`; no spring overshoot anywhere. Durations: 160 (micro), 360 (UI), 640 (reveal), 1100 (hero sequence pieces).
- **Reveal:** `[data-reveal]` gets `.is-in` from an IntersectionObserver (copy the pattern of `sites/v-servis/src/components/RevealObserver.tsx`): opacity 0 to 1 and `translateY(14px to 0)`, 640ms, stagger 70ms (max 6 siblings via `--i`). Images reveal with opacity only (no scale), so there is no layout shift.
- **Hero sequence (once, load):** t=500ms rows tick at 600/900/1200ms; signature draws 1300-2000ms; stamp at 2100ms: `opacity 0 to .9`, `scale(1.12 to 1)`, `rotate(-7deg to -5deg)` in 360ms (a stamp "thud", no bounce). Total under 2.5s; never blocks interaction.
- **Method ledger:** each of the 5 steps ticks and its rule scales in (`scaleY`) as it enters the viewport, sequentially, once.
- **Service ledger:** hover/focus on a row crossfades the sticky photo (opacity 360ms). Row underline is a `scaleX` pseudo-element.
- **Header:** adds a hairline + shadow once the page is scrolled (via an IntersectionObserver sentinel, not a scroll listener).
- **`prefers-reduced-motion: reduce`:** every sequence renders its final state immediately (ticks visible, signature drawn, stamp placed), no transitions, no crossfade delays. Test it.
- No scroll-jacking, no parallax, no cursor effects, no autoplay.

### 4.8 Voice
Short declarative sentences. Concrete over adjectival. Say what happens: "Pridemo na ogled", "Vi podpišete, šele nato izstavimo račun". Plural "mi", formal "vi". Warm without sentiment, no superlatives, no promises that are not in Section 2 ("vedno", "najbolj" only where the client says it). No exclamation marks, no emoji, no rhetorical questions in headings except in the FAQ.

### 4.9 Iconography
None as decoration. Numerals (01-06) and ticks are the iconography. If something must be iconic (menu button, phone), draw it inline as a single-stroke SVG on a 24px grid, 1.75px stroke, round caps (phone, close, hamburger, tick, arrow): one family, 5-6 glyphs total. Do NOT reuse the client's cyan circle icons (inconsistent sets; see ASSETS.md).

### 4.10 Component list
`Header` (+ `MobileMenu`, `MobileBar`), `Hero` (+ `HeroSheet`, `Seal`), `ProofStrip`, `ServiceLedger` (+ `ServiceRow`, sticky `ServicePhoto`), `Method` (+ `MethodStep`, `PayCallout`), `Trust` (+ `LogoStrip`, `Quote`), `Team` (+ `VoiceQuote`), `Faq` (native `<details>`), `Inquiry` (+ `WorkOrderBuilder`, `OrderSheet`, `ChipGroup`, `ContactCard`), `CtaBand`, `Footer`, `Photo`, `Title`, `Reveal` (observer), `Stamp`, `Btn`, `NotFound`.

### 4.11 Anti-"AI-site" blacklist (reject any of these in review)
Purple-to-blue or any gradients · glass/blurred blobs · emoji or stock icon sets · three-icon-card rows as the main idea (no equal icon cards for the six services) · sparkles, bubbles, droplets, spray-bottle clichés · "Elevate / Unlock / Seamless" and Slovene filler ("vrhunska kakovost", "celovite rešitve", "inovativne rešitve po meri", "najboljša izbira", "profesionalni pristop", "strokovnjaki za čiščenje") · fake counters or animated count-ups · invented numbers, badges, ISO marks, "garancija", star ratings · stock photos · centred-everything layouts · default shadcn/Tailwind look · identical radii and shadows on everything · bounce/spring animations · gradient headline text · a Pacom-bull mascot enlarged beyond its resolution · a memorial reference · all-caps headlines.

---

## 5. Page spec (single page, section order is fixed)

Order: Header · 5.2 Hero · 5.3 Proof strip · 5.4 Services · 5.5 Method · 5.6 Trust · 5.7 Team · 5.8 FAQ · 5.9 Inquiry (work-order builder + contact) · 5.10 Closing band · Footer · `NextSteps` (platform block, last).
Anchors: `#storitve`, `#nacin-dela`, `#zaupanje`, `#ekipa`, `#vprasanja`, `#povprasevanje`. Exactly one `<h1>` (hero). One `<h2>` per section; `<h3>` for rows.

Character budgets are the `max` values to set in `content.ts` (headings about 80, short body 200-260, long 400-520). Keep the copy exactly as written.

### 5.1 Header (sticky) and chrome
Purpose: orient, one primary action always in reach.
- Left: logo `pacom-logo-300w.png` at 52px high (mobile 44px), placed directly on paper (the PNG is transparent). Link to `#top`. If the logo looks soft on 2x displays, use the on-white 1200px JPG cropped to the mascot with `mix-blend-mode: multiply` (works on paper only).
- Centre (desktop ≥1024): nav links, Schibsted 560, 15px: `Storitve` · `Način dela` · `Reference` · `Ekipa` · `Kontakt` (Kontakt goes to `#povprasevanje`). Underline on hover/focus = `scaleX` pseudo-element in `--pen`.
- Right: phone link (`051 421 837`, `tel:`) as text with a small phone glyph; primary `Btn` "Želim ponudbo" to `#povprasevanje`.
- Under 1024px: logo + a `Menu` button (opens a full-height sheet on paper with large Young Serif links 32px, the phone number in `--fs-lead`, and the CTA; focus-trapped, `Esc` closes, `aria-expanded`). **Mobile bottom bar** (≤767px): two equal buttons "Pokliči" (tel) and "Želim ponudbo"; hidden while `#povprasevanje` or the footer is on screen (IntersectionObserver); add matching bottom padding to `body` so nothing is covered, and make sure it never overlaps the `NextSteps` block.
- Header height 72px (64 on mobile), fixed height (no resize on scroll, only the hairline/shadow appears).
- Skip link first in the body.

Copy:
| key | value |
|---|---|
| `nav.skip` | Preskoči na vsebino |
| `nav.main` | Glavna navigacija |
| `nav.menuOpen` | Odpri meni |
| `nav.menuClose` | Zapri meni |
| `nav.home` | Pacom, na začetek strani |
| `nav.items` (label, anchor) | Storitve (`storitve`) · Način dela (`nacin-dela`) · Reference (`zaupanje`) · Ekipa (`ekipa`) · Kontakt (`povprasevanje`) |
| `nav.cta` | Želim ponudbo |
| `nav.call` (aria) | Pokličite 051 421 837 |
| `nav.barCall` | Pokliči |
| `brand.logoAlt` | Pacom d.o.o., čistilni servis |

### 5.2 Hero
**Purpose:** state the promise, show real people at real work, plant the work-order idea, offer the two actions.
**Layout (desktop):** 12 cols. Left 6 cols: eyebrow, h1 (`--fs-display`, Young Serif), lead, two buttons, then a quiet line with the phone. Right 6 cols, bleeding to the page edge: the scrubber photo (3:2, `--r-2`, focal `62% 55%`), and the **HeroSheet** (paper sheet, 300px wide, rotated -1.5°, overlapping the photo's bottom-left by 40px) with the sequence from 4.7. The **Seal** sits at the photo's top-right corner, 88px, overlapping by 24px. **Mobile:** h1, lead, buttons, then the photo with the sheet overlapping its bottom edge (sheet width 78%). Hero height is content-driven (no 100vh), min 560px on desktop.
**Copy:**
| key | value | max |
|---|---|---|
| `hero.eyebrow` | Čistilni servis, Novo mesto | 40 |
| `hero.title` | before: `Kar se dogovorimo, ` · em: `to velja` · after: `.` | 80 |
| `hero.sub` | Redno in generalno čiščenje poslovnih prostorov, stopnišč, stanovanj in novogradenj na Dolenjskem in v Posavju. Delo opravimo po dogovoru, plačate pa le tisto, kar je bilo dejansko opravljeno. | 240 |
| `hero.cta` | Želim ponudbo | 30 |
| `hero.ctaCall` | Pokličite 051 421 837 | 40 |
| `hero.photoAlt` | Sodelavka Pacoma s strojem za pranje tal na hodniku ob stopnišču | 120 |
| `hero.sheet.title` | Delovni nalog | 30 |
| `hero.sheet.rows` | Ogled na terenu · Izvedba del · Pregled prostorov | each 40 |
| `hero.sheet.sign` | Podpis naročnika | 30 |
| `hero.sheet.stamp` | Opravljeno po dogovoru | 40 |
| `hero.seal` | Pacom · Novo mesto · od leta 1990 · | 60 |
| `hero.sealAlt` | Pečat: Pacom, Novo mesto, od leta 1990 | 80 |

### 5.3 Proof strip
**Purpose:** four honest facts in one glance. **Layout:** full-width band on `--white`, hairline above and below; four cells separated by vertical rules (2x2 on mobile). Value in Young Serif `--fs-h2`, label Schibsted 15px `--slate`. **No count-up**; static text. Small footnote below in `--muted`.
| key | value | max |
|---|---|---|
| `proof.items[0]` | value `Od 1990` · label `čistilni servis v Novem mestu` | 12 / 50 |
| `proof.items[1]` | value `850+` · label `naročnikov, podjetij in družin` | 12 / 50 |
| `proof.items[2]` | value `22` · label `sodelavk in sodelavcev v ekipi` | 12 / 50 |
| `proof.items[3]` | value `15 dni` · label `rok plačila po podpisanem delovnem nalogu` | 12 / 60 |
| `proof.note` | Številke so povzete po navedbah podjetja in javnih poslovnih registrih. | 120 |
(The "22" is registry-derived and "850+" is the company's own claim: both go to the HANDOFF open questions.)

### 5.4 Services: "Od stopnišča do novogradnje"
**Purpose:** show all six services as ledger line items (not cards), with a real photo per service and a way to start the inquiry.
**Layout (desktop ≥1024):** 12 cols. Left 7 cols: sticky heading block (eyebrow, h2, intro) then the **ledger**: six rows separated by hairlines; each row = numeral `01`-`06` (Schibsted tabular 650, `--pen`), name (`h3`), `meta` chip (`--lilac-100` bg, ink, `--r-1`), body, and a text link "Želim ponudbo" with an arrow. Right 5 cols: sticky `ServicePhoto` frame (1:1, max 460px) cross-fading to the photo of the hovered/focused/in-view row (default row 01). **Mobile:** each row shows its own photo (3:2) below the text; no sticky frame. Photos in Section 7.
**Interactions:** hover/focus/viewport-active row: numeral and a left `--pen` rule (`scaleY`) activate; frame crossfades (opacity). "Želim ponudbo" in a row scrolls to `#povprasevanje` and preselects the builder (custom event `pacom:preselect` with `{space?, kind?}`): row 01 `business`, 02 `stairs`, 03 `kind: regular`, 04 `kind: general`, 05 `home`, 06 `newbuild`. Without JS the link is just the anchor.
**Copy:**
| key | value | max |
|---|---|---|
| `services.eyebrow` | Storitve | 30 |
| `services.title` | Od stopnišča do novogradnje (no em) | 80 |
| `services.intro` | Obseg in pogostost čiščenja vedno prilagodimo vašim potrebam. Pri nas ni pavšala: plačate dejansko opravljeno delo. | 200 |
| `services.cta` | Želim ponudbo | 30 |
| row 01 | name `Čiščenje poslovnih prostorov` · meta `Redno ali po dogovoru` · body `Zanesljivo, prilagodljivo in zaupno čiščenje pisarn, trgovin, skladišč in storitvenih dejavnosti. Čas čiščenja prilagodimo vam, zagotavljamo diskretnost.` · photoAlt `Sodelavka Pacoma z drogom čisti žaluzije na poslovni stavbi` | 50 / 40 / 220 / 120 |
| row 02 | name `Čiščenje stopnišč` · meta `Večinoma enkrat tedensko` · body `Stopnišča večstanovanjskih stavb, poslovnih objektov in parkirišč. Teraco, vinas plošče ali keramiko vzdržujemo glede na vrsto tal.` · photoAlt `Sodelavka Pacoma pri omari s čistili na hodniku večstanovanjske stavbe` | same |
| row 03 | name `Redno čiščenje` · meta `Dnevno, večkrat tedensko, mesečno` · body `Obseg in pogostost prilagodimo vašim potrebam: dnevno, večkrat tedensko ali mesečno. Sodelavke in sodelavci se prilagodijo vašemu urniku.` · photoAlt `Sodelavka v uniformi Pacom z drogom za čiščenje, posnetek od ramen navzdol` | same |
| row 04 | name `Generalno čiščenje` · meta `Enkratno, po dogovoru` · body `Enkratno čiščenje od vrha navzdol, tudi po beljenju, prenovi kopalnice ali poslovnih prostorov. Zajema ometanje pajčevine, pohištvo in delovne površine, vrata, stikala in vtičnice, stensko keramiko, sanitarije in tla.` · photoAlt `Čistilna naprava za globinsko čiščenje na sedežni garnituri` | 50 / 40 / 260 / 120 |
| row 05 | name `Čiščenje stanovanj` · meta `Redno, po dogovoru` · body `Redno čiščenje na domu po dogovoru. Pri vas praviloma čisti vedno ista sodelavka, opravljeno delo pa vpiše v vpisni list.` · photoAlt `Roke v predpasniku s tiskom Pacom pri delu na domu` | same |
| row 06 | name `Čiščenje novogradenj` · meta `Po koncu gradbenih del` · body `Po koncu gradbenih del in adaptacij, od tal do stropa, od stopnišča do pohištva. Za podjetja in zasebnike, ki se želijo vseliti brez stresa.` · photoAlt `Roka z brisalcem na zasteklitvi po zaključenih delih` | same |
(Row 04 photo is the upholstery extractor and row 05 the ironing apron: the alt texts describe only what is visible and do not add services.)

### 5.5 Method: "Dogovor, delo, podpis."
**Purpose:** this is the distinctive proof. Show the five steps and the signing ritual.
**Layout:** `--paper-2` band. Left 5 cols sticky: eyebrow, h2, intro, then the **PayCallout** (a paper sheet with big "Brez pavšala" in Young Serif and one sentence). Right 7 cols: the **ledger of five steps**: each step has a numeral in a ruled square (2px radius), a ballpoint tick that appears when the step enters the viewport (sequential, once), name (h3), body; a vertical hairline connects the squares and draws down (`scaleY`) as steps appear. The last step shows a small signature line (`--pen`) that draws when it enters. If the shot-list *delovni nalog* photo arrives, it slots under the PayCallout (4:5); until then no image (do not fake it). Mobile: single column, callout after the steps.
**Copy:**
| key | value | max |
|---|---|---|
| `method.eyebrow` | Način dela | 30 |
| `method.title` | before `Dogovor, delo, ` · em `podpis` · after `.` | 80 |
| `method.intro` | Na koncu dela sodelavka v delovni nalog vpiše, kaj je bilo narejeno in koliko časa je trajalo. Vi prostore pregledate in podpišete. Šele nato izstavimo račun. | 220 |
| `method.steps[0]` | name `Pogovor in svetovanje` · body `Povejte nam, kaj potrebujete. Svetujemo, kako prostore očistiti najbolj ekonomično in tako, da bodo površine dolgo zdržale.` | 40 / 200 |
| `method.steps[1]` | name `Ogled na terenu` · body `Pridemo na ogled in se dogovorimo za obseg dela in termin. Ključe nam lahko predate ali pa počakate sodelavke in jim odklenete.` | same |
| `method.steps[2]` | name `Načrtovanje dela` · body `Pripravimo ponudbo in razpored. Čas čiščenja vedno prilagodimo vam, tudi izven delovnega časa.` | same |
| `method.steps[3]` | name `Izvedba del` · body `Delo opravijo preverjene sodelavke, zaposlene za nedoločen čas. Novo sodelavko najprej uvede izkušena kolegica.` | same |
| `method.steps[4]` | name `Pregled in podpis` · body `Pred koncem dela vas pokličemo, da prostore pregledate. Delo vpišemo v delovni nalog, vi ga podpišete, mi pa izstavimo račun z rokom plačila 15 dni.` | 40 / 220 |
| `method.pay.title` | Brez pavšala | 30 |
| `method.pay.body` | Plačate čas in delo, ki ju je sodelavka vpisala v delovni nalog in ki ste ju vi podpisali. | 160 |
(Their own step 5 is "Skrb za vzdrževanje"; it has no stated content, so we renamed it to what the FAQ describes. Flag in HANDOFF.)

### 5.6 Trust: references and testimonials
**Purpose:** real names, real words, nothing dressed up.
**Layout:** `--paper`. Eyebrow, h2, intro. Then the **LogoStrip**: seven logo plates on pure `--white` (the supplied JPGs have white boxes), 1 row of 7 on desktop (min 120px each), 2 rows on tablet, a horizontal scroll-snap row on mobile; logos shown static in their own colours (no filters, no hover effect). Below: the featured testimonial (Acer, `--fs-h3` large, Young Serif, with a huge „ in `--lilac` as a graphic) on the left 7 cols; the other two testimonials stacked on the right 5 cols as ruled quotes. Last: a thin line with the memberships.
**Copy:**
| key | value | max |
|---|---|---|
| `trust.eyebrow` | Reference | 30 |
| `trust.title` | before `Nekateri naročniki so z nami že več kot ` · em `20 let` | 80 |
| `trust.intro` | Predstavljamo nekaj naročnikov, ki nam zaupajo že vrsto let. | 120 |
| `trust.logosLabel` (aria) | Naročniki podjetja Pacom | 60 |
| `trust.logos[]` (name = alt) | `Acer Novo mesto` · `DS Smith` · `LON` · `Malkom` · `Diagnostični center Bled` · `Škerlj, odvetniška pisarna` · `Zarja Novo mesto` | 50 each |
| `trust.quotes[0]` | text `S podjetjem Pacom sodelujemo že od vsega začetka našega delovanja – skoraj 30 let. V vsem tem času so se vedno izkazali kot zaupanja vredni, strokovni in kvalitetni partnerji. Vemo, da se lahko vedno zanesemo na njih, saj so se znali tudi v izjemnih situacijah prilagoditi našim potrebam s fleksibilnostjo in prijaznostjo. Lahko rečem, da so zaradi njih naši prostori prijetno delovno okolje za vse zaposlene.` · author `Suzana S., Acer Novo mesto d.o.o.` | 520 / 80 |
| `trust.quotes[1]` | text `Pacom že 7 let skrbi za čistočo naših poslovnih prostorov, ki jo opazijo tudi naši tuji partnerji. Vedno omenjajo kako čisto je pri nas. Visok nivo strokovnosti in zaupanja sta pa še pika na i.` · author `Simon P., laboratorijska oprema` | 260 / 80 |
| `trust.quotes[2]` | text `Zelo prijazen odnos. Všeč mi je, da vam lahko popolnoma zaupam, da se držite dogovorov in da je vse tako čisto. Sem prefekcionist in res še nikoli nisem bila tako zadovoljna s čistilnimi storitvami na domu.` · author `Martina S., Trebnje` | 260 / 80 |
| `trust.member` | Članica Območne obrtno-podjetniške zbornice Novo mesto in BNI Situla. | 120 |
Quote text is verbatim from the client's published page (RESEARCH.md §3); do not edit it, render it with Slovene quotes „…“. If `trust.logos` is empty, render the names as a typographic list.

### 5.7 Team: "Ljudje, ki jim lahko zaupate ključe"
**Purpose:** put faces and employment facts behind the trust claim.
**Layout:** photo-led. Full-container team photo (16:10, `--r-2`) with the caption, below it two columns: left h2 + body, right the two employee voices as quotes in a ruled stack. Mobile single column. Use `team-group-standing-1600.jpg` by default (calmer); the cheering one is an alternative. Client must confirm which group photo is shown (Section 9).
**Copy:**
| key | value | max |
|---|---|---|
| `team.eyebrow` | Ekipa | 30 |
| `team.title` | before `Ljudje, ki jim lahko ` · em `zaupate ključe` | 80 |
| `team.body` | Sodelavke in sodelavci so zaposleni za nedoločen čas. Pred samostojnim delom na terenu delajo skupaj z izkušeno kolegico, redno pa se tudi izobražujejo, saj na trg prihajajo novi materiali in okolju prijaznejša čistila. | 260 |
| `team.photoAlt` | Skupinska fotografija ekipe Pacom v delovnih oblačilih pred poslovno stavbo | 120 |
| `team.caption` | Ekipa Pacom | 60 |
| `team.voicesTitle` | Sodelavke o delu v podjetju | 60 |
| `team.voices[0]` | text `V podjetju Pacom sem zaposlena od leta 1995. Prva dva leta sem delala preko študentskega dela, od leta 1997 pa sem redno zaposlena. Glede na to, da sem začela kot delavka – čistilka na terenu in sem sedaj zaposlena kot organizatorka dela, lahko rečem, da poznam vse stopnje dela v podjetju.` · author `Sabina Pavlin, organizatorka dela` | 340 / 60 |
| `team.voices[1]` | text `V podjetju sem zaposlena že od leta 2005. V podjetju dobivam nova znanja, zadovoljna sem, ker je delo organizirano in kolektiv je med seboj povezan.` · author `Anka, v podjetju od leta 2005` | 200 / 60 |

### 5.8 FAQ
**Purpose:** answer the questions of someone about to hand over keys. **Layout:** left 4 cols h2 + intro, right 8 cols: native `<details>/<summary>` list, hairlines, `+` glyph that rotates 45° (`transform`), answers in `--fs-body`. First item open by default. No animation of height (CSS-only `details` open/close). Real keyboard support comes free.
**Copy:**
| key | value | max |
|---|---|---|
| `faq.eyebrow` | Vprašanja | 30 |
| `faq.title` | Pogosta vprašanja | 80 |
| `faq.intro` | Če odgovora ne najdete, nas pokličite ali nam pišite. | 120 |
| `faq.items[0]` | q `Ali moram biti med čiščenjem prisoten?` · a `Ne. Na ogledu se dogovorimo za obseg dela in termin. Ključe nam lahko predate ali pa počakate sodelavke in jim odklenete prostore. Pred koncem dela vas pokličemo, da prostore pregledate in jih zaklenete.` | 90 / 320 |
| `faq.items[1]` | q `Ali pri meni doma čisti vedno ista oseba?` · a `Da, trudimo se, da prostore vedno čisti ista oseba. Vaš dom pa pozna vsaj tri sodelavke, zato čiščenje poteka tudi ob dopustu ali bolniški odsotnosti.` | same |
| `faq.items[2]` | q `Ali plačam pavšal?` · a `Ne. Vedno plačate dejansko opravljeno delo. Sodelavka v delovni nalog vpiše opis opravljenega dela in porabljen čas, vi ga pregledate in podpišete.` | same |
| `faq.items[3]` | q `Kakšni so plačilni pogoji?` · a `Na podlagi podpisanega delovnega naloga izstavimo račun z rokom plačila 15 dni.` | same |
| `faq.items[4]` | q `Ali lahko čistite izven delovnega časa?` · a `Čas čiščenja vedno prilagodimo naročniku. Povejte nam, kdaj so vaši prostori prazni, in se dogovorimo za termin.` | same |
| `faq.items[5]` | q `Kako so sodelavke preverjene?` · a `Sodelavke so v podjetju zaposlene za nedoločen čas. Preden začnejo samostojno delati na terenu, delajo skupaj z izkušeno kolegico, ki preveri, ali upoštevajo navodila za kakovostno opravljeno storitev.` | same |
| `faq.items[6]` | q `Kako pogosto je treba čistiti tekstilne talne obloge?` · a `Odvisno od obremenitve. V pisarni z veliko prehodnosti jih čistimo enkrat letno, doma običajno zadošča enkrat na dve do tri leta.` | same |

### 5.9 Inquiry: the work-order builder + contact
**Purpose:** the conversion. Section id `povprasevanje`. `--paper` background; the sheet is `--white`.
**Layout (desktop):** 12 cols. Left 6 cols: eyebrow, h2, intro, then the **form** as three ruled fieldsets and a small field group. Right 6 cols: the sticky **OrderSheet** (paper sheet with perforated bottom, two pseudo-sheets behind) and below it the **ContactCard**. Mobile: the form first; the OrderSheet collapses into a compact summary above the send button ("Delovni nalog" with the filled lines), contact card after.
**Form (real inputs, labelled, keyboard-first):**
1. Fieldset "Kaj naj očistimo?": radio chips (visually chips, real `input[type=radio]` with visible focus ring): business `Poslovne prostore` · home `Stanovanje ali hišo` · stairs `Stopnišče` · newbuild `Novogradnjo ali prenovljen objekt`.
2. Fieldset "Vrsta čiščenja": regular `Redno čiščenje` · general `Generalno čiščenje (enkratno)` · unsure `Še ne vem, svetujte mi`.
3. Fieldset "Kako pogosto?" (shown only if kind is regular or unsure): daily `Dnevno` · multi `Večkrat tedensko` · weekly `Tedensko` · monthly `Mesečno` · agree `Po dogovoru`.
4. Text fields: `Kraj objekta` (placeholder `npr. Novo mesto`, autocomplete `address-level2`), `Ime in priimek` (`name`), `Telefon` (`tel`), `Podjetje (neobvezno)` (`organization`), `Sporočilo (neobvezno)` (textarea).
**OrderSheet behaviour:** lines "Naročnik", "Objekt", "Vrsta čiščenja", "Pogostost", "Kraj", "Telefon", "Opomba" show `—` until set; each filled line enters (opacity + translateY 6px, 160ms) with its tick (scale/opacity). When space, kind and (name or phone) are set: signature line draws and the stamp "Pripravljeno" lands. `aria-live="polite"` on the sheet's summary text only (not on every keystroke: update on blur/change). Without JS the sheet is hidden and the send control is a plain `mailto:` anchor with a generic subject.
**Send:** a `<button type="button">` that validates (errors in `role="alert"` text under the first invalid group) and then sets `window.location.href` to `mailto:<email>?subject=<enc>&body=<enc>`. Build the body from content strings: greeting, intro line, then one `Label: value` line per filled field (labels taken from the same content keys as the sheet), then sign-off. Encode with `encodeURIComponent`, join lines with `%0D%0A`. Keep the URL under 1800 characters (truncate the free-text note if needed). The mail address and subject come from content (`contact.email`, `inquiry.mail.subject`). It must never `fetch`, `XMLHttpRequest` or post anything. A secondary link next to the button: "Raje pokličete? 051 421 837" (`tel:`).
**Preselect:** listen for `pacom:preselect` from the service rows, set the matching radios, scroll `#povprasevanje` into view (smooth unless reduced motion) and move focus to the first unanswered fieldset's legend.
**Copy:**
| key | value | max |
|---|---|---|
| `inquiry.eyebrow` | Povpraševanje | 30 |
| `inquiry.title` | before `Povejte, kaj potrebujete. ` · em `Ponudbo pripravimo mi` · after `.` | 80 |
| `inquiry.intro` | Povpraševanje je neobvezujoče. Sestavite delovni nalog in ga pošljite po e-pošti ali nas pokličite. Odgovorimo v najkrajšem možnem času. | 200 |
| `inquiry.spaceLegend` | Kaj naj očistimo? | 40 |
| `inquiry.space` | Poslovne prostore · Stanovanje ali hišo · Stopnišče · Novogradnjo ali prenovljen objekt | 40 each |
| `inquiry.kindLegend` | Vrsta čiščenja | 40 |
| `inquiry.kind` | Redno čiščenje · Generalno čiščenje (enkratno) · Še ne vem, svetujte mi | 40 each |
| `inquiry.freqLegend` | Kako pogosto? | 40 |
| `inquiry.freq` | Dnevno · Večkrat tedensko · Tedensko · Mesečno · Po dogovoru | 30 each |
| `inquiry.fields` | place `Kraj objekta` (ph `npr. Novo mesto`) · name `Ime in priimek` · phone `Telefon` · company `Podjetje (neobvezno)` · note `Sporočilo (neobvezno)` | 40 each |
| `inquiry.sheet` | title `Delovni nalog` · rows `Naročnik`, `Objekt`, `Vrsta čiščenja`, `Pogostost`, `Kraj`, `Telefon`, `Opomba` · empty `—` · sign `Podpis naročnika` · stamp `Pripravljeno` | 30 each |
| `inquiry.send` | Pošlji po e-pošti | 30 |
| `inquiry.sendHint` | Odprl se bo vaš e-poštni program z izpolnjenim sporočilom. | 120 |
| `inquiry.callAlt` | Raje pokličete? | 40 |
| `inquiry.reset` | Počisti nalog | 30 |
| `inquiry.errors` | space `Izberite vrsto prostora.` · kind `Izberite vrsto čiščenja.` · contact `Vpišite ime ali telefon, da vas lahko pokličemo.` | 80 each |
| `inquiry.mail` | subject `Povpraševanje za čiščenje` · greeting `Spoštovani,` · intro `želim ponudbo za čiščenje.` · signoff `Lep pozdrav` | 60 each |
| `contact.card` | title `Pacom d.o.o.` · labels `Naslov`, `Poslovna enota`, `Telefon`, `E-pošta`, `Kontaktna oseba` | 30 each |
| `contact.*` values | street `Cankarjeva ulica 9` · city `8000 Novo mesto` · unit `Šmihel 20, Novo mesto` · phoneDisplay `051 421 837` · phoneTel `+38651421837` · email `info@pacom.si` · person `Sabina Pavlin, organizatorka dela` | |
| `contact.facebook` | label `Facebook` · url `https://www.facebook.com/PACOMcistilniservis/` | |

### 5.10 Closing band (dark)
`--iris-900` full-width. Behind the text, place `soapy-window-sponge-1873.jpg` at `opacity: .22` over the flat `--iris-900` (opacity only, no blend modes, no gradient overlay). Title Young Serif `--fs-h2` in `--paper`, em in `--lilac-200`. Buttons: primary on dark = `--paper` bg with `--iris-900` text; secondary = 1.5px `--lilac-200` border. Focus ring `--sky-300`.
| key | value | max |
|---|---|---|
| `cta.title` | before `Vaši prostori, ` · em `naša skrb` · after `.` | 80 |
| `cta.body` | Pokličite ali pošljite povpraševanje. Odgovorimo v najkrajšem možnem času. | 160 |
| `cta.primary` | Želim ponudbo | 30 |
| `cta.secondary` | Pokličite 051 421 837 | 40 |

### 5.11 Footer (kept on `--iris-900`, directly under the band, separated by a `--lilac` hairline)
Left: seal (white version via `currentColor`), legal block. Middle: anchor links (same labels as nav). Right: contact lines and the Facebook link. Bottom hairline row: copyright. Nothing legal-text, no privacy/cookie links.
| key | value | max |
|---|---|---|
| `footer.company` | Pacom d.o.o. | 40 |
| `footer.address` | Cankarjeva ulica 9, 8000 Novo mesto | 80 |
| `footer.unit` | Poslovna enota: Šmihel 20, Novo mesto | 80 |
| `footer.registry` | Matična št. 5439752000 · ID za DDV SI74443151 | 80 |
| `footer.navTitle` | Na strani | 30 |
| `footer.contactTitle` | Kontakt | 30 |
| `footer.copy` | © 2026 Pacom d.o.o. | 60 |

### 5.12 Meta, 404, favicon
| key | value | max |
|---|---|---|
| `meta.title` | Pacom – čistilni servis v Novem mestu od leta 1990 (50 chars) | 60 |
| `meta.description` | Redno in generalno čiščenje poslovnih prostorov, stopnišč, stanovanj in novogradenj v Novem mestu. Dogovor, ki velja, in plačilo po opravljenem delu. (149 chars) | 160 |
| `notFound.title` / `.body` / `.link` | Te strani ni · Vrnite se na začetno stran. · Na začetek | 60 / 120 / 40 |
Favicon: `src/app/icon.png` (64x64 resized from `pacom-mascot-head-94.png`, never upscaled; flag the source as low-res). Metadata keeps `robots: { index: false, follow: false, nocache: true }`. No sitemap, no OG tags beyond title/description.

### 5.13 Open-ended copy to hide or empty-state
- `trust.logos`, `trust.quotes`, `team.voices`, `method.photo`: if any list is empty the block is omitted (no empty shells).
- The `ProofStrip` hides any cell whose value is empty.

---

## 6. Technical spec and platform constraints

Copied from the repo's `CLAUDE.md`; follow exactly.

- **Stack:** Next.js 16 App Router (React 19.3, `next 16.4.6`), TypeScript strict, **no `any`** (if unavoidable, comment why). `proxy.ts` not `middleware.ts`; `params`, `searchParams`, `cookies()`, `headers()` are async. When unsure read `node_modules/next/dist/docs/` before writing code.
- **Package:** pnpm workspace package `sites/pacom`, name `@spletne-site/pacom`, copied from `templates/scaffold` by you (Section 8, step 1).
- **Never edit:** `src/proxy.ts`, `src/app/gate/`, `src/app/api/revalidate/`, `src/lib/env.ts`, `src/lib/content.ts`, `src/app/next-steps/`, `src/lib/next-steps.ts`.
- **Root layout:** keep `export const dynamic = "force-dynamic"`, keep `generateMetadata` reading `t.meta.title/description` with `robots: { index: false, follow: false, nocache: true }`, `<html lang="sl">`, and render `<NextSteps options={nextStepsOptions} submit={submitRequest} />` (from `@spletne/next-steps`, with `submitRequest` from `@/app/next-steps/actions` and `nextStepsOptions` from `@/lib/next-steps`) **last, under the footer**. Render order: skip link, `<Header>`, `<main id="main">{children}</main>`, `<Footer>`, `<NextSteps …/>`, `<RevealObserver/>`.
- **All visible text in `src/content.ts`**, split into `src/content/*.ts` (e.g. `core.ts` for meta/brand/nav/contact/footer/notFound, `home.ts` for hero…cta, `form.ts` for the inquiry builder). Use only the helpers from `@spletne/content`: `text(label, {multiline?, max?})`, `title(label)` (`{before, em?, after?}`; render `em` as `<em>` only when present), `image(label)` (`{src, alt}`), `list(label, itemSchema, max?)`, `section(label, shape)`, and `defineContent(schema, defaults)`. Pages read content with `await getContent()` from `@/lib/content`. Pass content into client components as props (do not import content in client components). No string literals containing letters in JSX (this includes `alt`, `aria-label`, `placeholder`, `title`, `href` text, `hidden` text); symbols and punctuation-only strings (`→`, `©`, `/`, `·`, `—`) are allowed. `spletne lint` must pass.
  - Field **labels** in English (admin is English-only), **defaults** Slovenian, each default respecting its `max` (use the budgets in Section 5; round `max` up generously, e.g. 520 for the Acer quote).
  - Group fields by section so the partner can find them: `meta`, `brand`, `nav`, `contact`, `hero`, `proof`, `services`, `method`, `trust`, `team`, `faq`, `inquiry`, `cta`, `footer`, `notFound`. Give every list item a stable visible key (name/title/quote) for React `key`.
  - Non-text constants (anchor slugs, aria `id`s, photo keys, object-position values, event names `pacom:preselect`) live in `src/lib/site.ts`; they are identifiers, not visible text.
- **Images:** import from `src/assets/` (bundled, hashed under `/_next/static`), render with `next/image` (explicit `sizes`, `priority` only on the hero photo and the logo). Never hot-link, never rely on `public/` for client assets. Alt text from content. The `image()` helper (URL+alt) is only for images the partner must swap by URL; here use content `alt` strings plus imported files.
- **Fonts:** `next/font/local` from `src/fonts/` (Section 4.3), preload, `display: swap`. No Google Fonts, no CDN, no external scripts of any kind. The finished page must make **zero** requests to any other origin (verify in Section 8).
- **Forms:** nothing posts anywhere. The inquiry builder only constructs a `mailto:`/`tel:`. No `fetch`/XHR in site code (the only network calls are the platform's NextSteps and content fetch, which you do not touch).
- **No legal text or links** (no privacy, cookies, terms; not even to spletne.com). No analytics. Keep noindex. No sitemap. A favicon and a footer are required.
- **Accessibility and performance:** semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1`, visible focus (3px `--pen` ring with 3px offset on paper; `--sky-300` on dark), AA contrast, all interactive targets at least 44x44px, radio groups are real radios, `details/summary` for FAQ, `aria-expanded` on the mobile menu, `role="alert"` for form errors, `prefers-reduced-motion` honoured everywhere, no layout shift (imported images carry intrinsic width/height or sit in aspect-ratio boxes, the display and text faces are preloaded, give headings a stable `line-height` and `min-height` where a font swap could reflow, reserve space for the sticky frame). Target Lighthouse mobile ≥95 performance, 100 accessibility, ≥95 best practices.
- **Responsive:** 360, 390, 768, 1024, 1280, 1536, 1920 px must all look intentional; no horizontal scroll at 360; max content width 1240 so 1920 is calm, not stretched.
- **Port and env:** dev on **3201** (never 3100/3101). `.env.local` (never committed, `.env*` is git-ignored) with random `SITE_SESSION_SECRET`, `SITE_API_TOKEN`, `SITE_REVALIDATE_TOKEN`, `SITE_SLUG=pacom`, `CONTROL_PLANE_URL=https://app.spletne.com`, `SITE_DEV_BYPASS=1`, `SITE_INSECURE_COOKIES=1`. No `ADMIN_URL` exists, so skip `new-site` and `sync-schema`.

### 6.1 File layout to create
```
sites/pacom/
  package.json  next.config.ts  tsconfig.json  .env.example  (from scaffold; __SLUG__ -> pacom)
  src/
    proxy.ts  lib/{content.ts,env.ts,next-steps.ts}  app/{gate,api,next-steps}   # from scaffold, untouched
    app/{layout.tsx,page.tsx,not-found.tsx,icon.png}
    content.ts  content/{core.ts,home.ts,form.ts}
    components/{Header,MobileMenu,MobileBar,Hero,HeroSheet,Seal,ProofStrip,ServiceLedger,Method,Trust,LogoStrip,Quote,Team,Faq,Inquiry,WorkOrderBuilder,OrderSheet,ContactCard,CtaBand,Footer,Photo,Title,Stamp,Btn,RevealObserver}.tsx
    lib/{fonts.ts,images.ts,site.ts,types.ts,mailto.ts}
    styles/globals.css
    fonts/*.woff2 (four)    assets/*.jpg|png (Section 7)
  HANDOFF.md  MASTER-PROMPT.md  RESEARCH.md  research/ (already present)
```
Reference implementations (read-only): `platform/sites/v-servis/src` (RevealObserver, Header, Footer, content split, `Photo`), `platform/sites/klingroup/src` (fonts.ts with latin/latin-ext pairs, `Title`, `types.ts`, content/*.ts). Mirror their conventions; do not copy their look.

---

## 7. Asset plan

Source dir: `sites/pacom/research/assets/` (see ASSETS.md for sizes and rights). Copy and rename into `sites/pacom/src/assets/` as follows; import through `src/lib/images.ts` (typed `PHOTOS` map + `FOCUS` map like v-servis).

| Use | From (`research/assets/…`) | To (`src/assets/…`) | Focal point | Notes |
|---|---|---|---|---|
| Logo header/footer | `logo/pacom-logo-300w.png` | `logo.png` | n/a | max 52px high; on footer dark band place on a `--white` rounded plate (2px) because the lilac wordmark has low contrast on iris-900 |
| Favicon | `logo/pacom-mascot-head-94.png` | `app/icon.png` (64x64) | n/a | resize with ImageMagick `convert in.png -resize 64x64 icon.png` |
| Hero | `photos/scrubber-stairs-1024.jpg` | `hero-scrubber.jpg` | `62% 55%` | 3:2 desktop, 4:3 mobile |
| Service 01 | `photos/blinds-pole-1024.jpg` | `svc-business.jpg` | `70% 50%` | frame 1:1 |
| Service 02 | `photos/corridor-cleaning-cupboard-1024.jpg` | `svc-stairs.jpg` | `55% 55%` | |
| Service 03 | `photos/uniform-pole-1024.jpg` | `svc-regular.jpg` | `50% 50%` | faceless |
| Service 04 | `photos/upholstery-extractor-683sq.jpg` | `svc-general.jpg` | `45% 50%` | native square |
| Service 05 | `photos/ironing-apron-683sq.jpg` | `svc-home.jpg` | `50% 40%` | native square |
| Service 06 | `photos/window-squeegee-683sq.jpg` | `svc-newbuild.jpg` | `50% 50%` | native square |
| Team | `photos/team-group-standing-1600.jpg` | `team.jpg` | `50% 55%` | 16:10; client to confirm |
| Closing band | `photos/soapy-window-sponge-1873.jpg` | `band-sponge.jpg` | `50% 50%` | opacity .22 over `--iris-900` |
| Reference logos (7) | `references/*.jpg` | `ref-<name>.jpg` | n/a | third-party trademarks, preview only; on `--white` plates |

Not used (kept in the research folder): `squeegee-glove-*`, `team-group-cheering-1600.jpg`, `blinds-pole-683sq.jpg`, all icons, all badges (the Company Wall 2022 badge must never appear), `pacom-logo-feat-1200w-on-white.jpg` (only as a fallback for a sharper header logo).
Fallbacks: if an image file is absent, `Photo` renders the ruled-paper placeholder (4.5) with its alt label and the build still passes. Do not download or add any stock imagery. Do not touch the files that depict or reference the late director.

---

## 8. Build process (in order) and QA

1. **Scaffold (no admin credentials available):**
   ```
   cd "/media/haz/New Volume/Work/boutique/worktrees/pacom"
   cp -Rn templates/scaffold/. sites/pacom/        # does not overwrite RESEARCH.md etc.
   grep -rl "__SLUG__" sites/pacom --include=package.json --include=.env.example | xargs sed -i 's/__SLUG__/pacom/g'
   ```
   Create `sites/pacom/.env.local` from `.env.example` with `SITE_SESSION_SECRET`, `SITE_API_TOKEN`, `SITE_REVALIDATE_TOKEN` each `$(openssl rand -base64 36 | tr '+/' '-_' | tr -d '=\n')`, `SITE_SLUG=pacom`, `CONTROL_PLANE_URL=https://app.spletne.com`, `SITE_DEV_BYPASS=1`, `SITE_INSECURE_COOKIES=1`. Never print or commit secrets. Then `pnpm install` at the repo root (adds the package and updates `pnpm-lock.yaml`).
2. **Design system first:** `globals.css` tokens (4.2-4.4), `fonts.ts` + the four woff2, `Btn`, `Title`, `Photo`, `Stamp`, `Seal`, `Reveal` observer, and check each component in the real page as you build it. Verify č š ž in Young Serif and Schibsted in a screenshot before going on. Commit: `feat(pacom): design system and fonts`.
3. **Content:** write `content/*.ts` with the Section 5 copy (defaults respect `max`), assemble `content.ts`. Commit with the scaffold: `feat(pacom): scaffold and content`.
4. **Sections:** Header and mobile bar → Hero + HeroSheet → ProofStrip → ServiceLedger → Method → Trust → Team → Faq → Inquiry/WorkOrderBuilder → CtaBand → Footer → NotFound. Commit in 2-4 logical commits (`feat(pacom): header, hero and proof`, `feat(pacom): services and method`, `feat(pacom): trust, team, faq and inquiry builder`).
5. **Polish:** focus states, hover, empty states, reduced motion, logo sharpness, favicon, mobile bar overlap with NextSteps, print-irrelevant. Commit `chore(pacom): polish and accessibility`.
6. **Checks (report real output; never claim a pass you did not run):**
   - `pnpm --filter @spletne/cli spletne lint pacom`
   - `cd sites/pacom && pnpm typecheck && pnpm build`
   - Dev view: `cd sites/pacom && pnpm exec next dev -p 3201` (SITE_DEV_BYPASS=1).
7. **Commit hygiene:** conventional one-line messages, several logical commits on `feat/site-pacom`, `git add -f` for any `.md`, include `pnpm-lock.yaml` with the first commit that changes it, **no co-author or attribution trailers**, only the configured git identity, never push, never touch other branches.

### 8.1 QA checklist (with evidence in HANDOFF.md)
- **Content truth:** every claim traced to Section 2. `grep -rniE "martinka|picelj|direktor|vrhunsk|inovativn|najbolj|celovit|certifik|garanc|nagrad|24 ur|zvezdic|€|EUR|likanj|razkuž" sites/pacom/src` plus `grep -rnE "\bISO\b" sites/pacom/src` must return no unintended hits ("najbolj ekonomično" in method step 1 is the one allowed "najbolj").
- **Placeholders:** `grep -rniE "lorem|TODO|FIXME|placeholder|xxx|href=\"#\"|about:blank|harashop|example\.com" sites/pacom/src` empty (hits for the HTML `placeholder` attribute on the form inputs are fine; every other hit is a bug).
- **Facts check:** phone `051 421 837` / `tel:+38651421837`, e-mail `info@pacom.si`, address `Cankarjeva ulica 9, 8000 Novo mesto`, `Šmihel 20`, matična `5439752000`, DDV `SI74443151` appear exactly; none of the forbidden numbers in 2.2 appear anywhere (`grep -rn "0590\|073378691\|041 630\|pacomnm" sites/pacom/src`).
- **Network:** with Playwright (`playwright-core` is in the repo's node_modules) load `http://localhost:3201/` and assert zero requests to non-localhost origins; assert no `fetch/XHR` fired by clicking "Pošlji po e-pošti" (it only sets `location.href` to `mailto:`).
- **Builder:** works with mouse, keyboard only (Tab, Space/arrows on radios, Enter on send), screen reader labels; errors appear for missing space/kind/contact; the generated `mailto:` decodes to readable Slovenian with č š ž intact and is under 1800 chars; preselect from every service row works; no JS leaves a working plain `mailto:` link.
- **Responsive** at 360 / 390 / 768 / 1024 / 1280 / 1536 / 1920: no overflow, sticky service frame only ≥1024, mobile bar not overlapping `NextSteps`, hero sheet not covering the CTA buttons, logo plates intact, no photo upscaled visibly.
- **Reduced motion:** with `prefers-reduced-motion: reduce` the hero sheet, ticks, signature and stamp are in their final state at first paint, crossfades are instant.
- **Type:** č š ž Č Š Ž in headings (Young Serif) and body (Schibsted) render in the intended families (no Georgia/system fallback glyphs), headings do not orphan a word on 360px, `em` is not italic.
- **Contrast:** run an AA check on every text/background pair (include text on the dark band, chips, ticks, focus ring); fix any below 4.5:1 (3:1 for 24px+ text and UI boundaries).
- **Checks:** lint passes, `pnpm typecheck` passes, `pnpm build` passes (paste the tails).
- **Proofreading:** read all Slovenian copy once more for diacritics, case, formal "vi", and no English leakage; do not rewrite verbatim quotes; list anything doubtful for a native speaker in HANDOFF.
- **Distinctiveness review:** compare against `sites/klingroup` and `sites/v-servis` screenshots: Pacom must not share their fonts, hero device, or section rhythm.

---

## 9. HANDOFF.md template (write to `sites/pacom/HANDOFF.md`, `git add -f`)

```markdown
# Pacom: preview handoff
Preview of a single-page site (gated, noindex), Slovenian only. All visible text in `src/content/*.ts` (assembled in `src/content.ts`, editable in the admin). Run: `SITE_DEV_BYPASS=1` is in `.env.local`; `pnpm exec next dev -p 3201` in this folder. Checks: `pnpm --filter @spletne/cli spletne lint pacom`, `pnpm typecheck`, `pnpm build` (paste results).
Note: the repo `.gitignore` ignores `*.md`; use `git add -f`.

## What is built
Header (sticky, mobile menu, mobile bottom bar) · Hero with animated work-order sheet and seal · Proof strip · Services ledger (6, sticky photo) · Method "Dogovor, delo, podpis" · Trust (7 logos, 3 testimonials) · Team · FAQ (7) · Inquiry: work-order builder -> mailto · Closing band · Footer · 404 · favicon. No analytics, no external requests.

## Where this differs from the brief
(List every deviation, with the platform rule that forced it. Expected: inquiry builds a `mailto:`; no server post; `sync-schema` not run because no ADMIN_URL; pnpm lockfile updated.)

## Verified facts used (source: RESEARCH.md)
Identity, address, phone, e-mail, matična and DDV, 6 services, method, payment terms, testimonials verbatim, 7 client logos.

## Company-stated or derived numbers (confirm before launch)
- "Od 1990" (registry 17.12.1990; their copy says "30 let").
- "850+" naročnikov: company's own claim since 2023.
- "22" sodelavcev: Companywall 22.49 average (2025); partner note.
- "15 dni" payment: their FAQ.

## Open questions for the client
1. Who leads the company now? Do they want a remembrance line? (No director is named or quoted; no memorial banner on the preview.)
2. Is 051 421 837 / info@pacom.si the right contact, and is Sabina Pavlin (organizatorka dela) the right named person?
3. "Od leta 1990" or "več kot 30 let"?
4. Confirm "850+" and "22".
5. Permission to show the 7 client logos, the 3 testimonials with these attributions, and the 2 employee quotes with names.
6. Which team photo, and is everyone in it fine to be shown?
7. Vector logo; originals of the photos (2400 px+); a photo of the real delovni nalog.
8. Opening hours; service area beyond Dolenjska and Posavje.
9. Their step 5 "Skrb za vzdrževanje" has no stated content: we show "Pregled in podpis". OK?
10. Do they still offer ironing / home help and upholstery deep cleaning (old pages and photos suggest yes)? We list neither.
11. May the hospital reference ("čiste prostore bolnišnice") be named? It is not on the page.
12. Keep the Facebook link? Keep "Članica OOZ Novo mesto in BNI Situla"?

## Derived by us
Order of services; "Pregled in podpis" step name; "Pripravljeno" stamp; builder options (Dnevno/Večkrat tedensko/Tedensko/Mesečno/Po dogovoru) drawn from their forms; meta description.

## Imagery
Client photos only (downloaded 2026-12-02 from pacom.si). Table of slot, file, ratio, replacement shot (from Section 4.5). Reference logos are third-party trademarks.

## Flags
- Live site sits behind a bot-verification page; we audited the Internet Archive copy of 2026-05-14.
- Partner outreach: the company is in a leadership transition; keep the approach sober and unhurried.
- Favicon is a 64 px downscale of a 94 px mascot head.
- Fonts: Young Serif and Schibsted Grotesk Variable (OFL-1.1), latin + latin-ext woff2 from Fontsource 5.3.0.
```
