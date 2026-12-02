# MASTER PROMPT — Commex Service Group preview website (single page, `sites/commex`)

You are a senior design-engineer building ONE long, finished-feeling landing page (a free *preview* site that Spletne.com shows to a prospective client) for **Commex Service Group**, a cleaning company in Novo mesto with a strong work-at-height speciality and a trade side. The page must read as an established group (decades of named clients, specialised equipment) — not as a template. Read this whole brief and `sites/commex/RESEARCH.md` and `sites/commex/research/assets/ASSETS.md` before writing code. You do not need to ask questions; every decision is made here. Anything unknown stays unknown (see §2.6).

---

## 0. Ground rules

1. **Truth over polish.** Every statement about the client comes from §2 (each fact has a source). Never invent: headcount beyond "več kot 20", revenue, certificates (no ISO is claimed anywhere), awards other than the OZS plaque, testimonials, prices, client names, team members, opening hours, response-time promises, founding year other than the company's own "od leta 1992". If something is missing, the component renders without it and the gap goes into `HANDOFF.md` ("Open questions for the client").
2. **Single page.** One route `/` (plus the platform's own `/gate`, `/api/revalidate`, `/next-steps`). No sub-pages, no blog, no legal pages, no legal links, no cookie banner, no forms that post anywhere. In-page anchors for navigation. `not-found.tsx` is the only extra route (small, on-brand, content from `content.ts`).
3. **Slovenian only** (`<html lang="sl">`), formal "vi", sober, warm, concrete; no English calques. All copy is final in §5; copy it exactly into `content.ts` defaults (keep every diacritic č š ž).
4. **Premium = restraint + proof.** Buyers are facility/plant/office managers. They are reassured by measurable reach, named references and plain scopes, not decoration.
5. **No placeholders ship:** no lorem, no `href="#"`, no dead buttons, no filenames as alt text, no half-filled templates.
6. **Platform rules in §6 are non-negotiable** (the build fails `spletne lint` otherwise).
7. **Git:** stay on branch `feat/site-commex` in `/media/haz/New Volume/Work/boutique/worktrees/commex`. Never `cd` into or edit `/media/haz/New Volume/Work/boutique/platform` or other worktrees. Conventional one-line commits, several logical commits, `git add -f` for any `.md`, **no co-author trailers or attribution lines**, never push, never touch other branches. Git may need `-c safe.directory='*'` here (dubious-ownership message).

---

## 1. Project goal, audience, conversion

**Goal.** Show Commex how a modern site would sell what they actually do best — *reach and continuity*: cleaning from the floor to a roof 40 m up, for the same named clients across 30 years — and make the owner say "that is us". It replaces a 2019-style Xara site with a content-less stock-photo home page, mismatched navigation and PDF-only references (see RESEARCH §2).

**Primary conversion:** call (07) 393 31 11 / 041 616 147 or send an enquiry by e-mail (`mailto:` built from content; the form is a mock that opens the visitor's mail client).
**Secondary:** read references → trust → enquire. **Tertiary:** apply for work (they are hiring cleaners).

**Audience:** facility/office/plant managers and administrators in Dolenjska, Posavje, Bela krajina (and Ljubljana/Slovenia on request): industry (pharma, automotive, wood, textile), banks and branches, car dealers, retail centres, schools/health centres/municipalities, hotels. Households are not the pitch.

**Feeling:** *a measured, technically competent, slightly cheeky Novo mesto company that has done this for 30 years and tells you exactly how high it can go.* The winking smiley logo is the personality — the page is serious about work, light about itself.

---

## 2. Client facts — source of truth

### 2.1 Identity
| Fact | Value | Source |
|---|---|---|
| Brand / legal | Commex · **COMMEX SERVICE GROUP Storitve in trgovina d.o.o.** | bizi.si registry; OOZ NM profile |
| Address | Kočevarjeva ulica 3, 8000 Novo mesto | commex.si "Osebna izkaznica" |
| Matična št. / Davčna št. / ID za DDV | 1550535 / 81702256 / SI81702256 | commex.si, bizi.si |
| Phones | (07) 393 31 11 · 041 616 147 (`tel:+38673933111`, `tel:+38641616147`) | commex.si |
| E-mail | info@commex.si | commex.si, bizi.si |
| On the market | "od leta 1992" (company's own statement; registry d.o.o. entry 18.09.2000) | commex.si/cistilni-servis-dolenjska |
| Regions | "najbolj aktivni v Dolenjski, Posavski, Belokranjski regiji", po dogovoru po vsej Sloveniji | same |
| Size | registry bracket 20–49 employees → copy says "več kot 20" **only if used at all** (default copy uses no headcount); partner's "43" and "1,5 M€" are NOT to appear | bizi.si |
| Credential | Silver plaque of Obrtno-podjetniška zbornica Slovenije "za 25 let dela v obrti" | commex.si home |
| Certificates | none claimed — do not add ISO badges | commex.si |
| Director | not named on the page (representative changed 04/2025 in registry) | bizi.si |

### 2.2 Business lines (the "group" structure of the page)
1. **Čiščenje prostorov** — daily (Mon–Fri), weekly, periodic cleaning of business/production premises; general cleaning; industrial plants (pharma, automotive, wood-processing, textile); shopping centres; after-construction.
2. **Tla in kamen** — machine floor cleaning and protection (textile, PVC/linoleum, rubber, ceramic, terrazzo, epoxy), natural-stone grinding/restoration by the Kunzle&Tasin system, oiling of wooden floors.
3. **Višinska dela** — windows/blinds, façades, roofs, solar panels with osmosis (demineralised water); 12 m from the ground with telescopic soft brushes, 15 m interior platforms, 40 m with lifting baskets and HIAB lifts.
4. **Trgovina in zastopstvo** — advice on buying cleaning agents, tools, vacuum technology, machines; door mats/runners (zaromet.pdf). The product range itself is not documented → minimal block.
**Sister site for later:** Commex **trgovina/oprema** (B2B catalogue + enquiry) is the most likely "other business"; optional micro-site **višinska čiščenja** (SEO for "čiščenje na višini", "pranje fasad Novo mesto").

### 2.3 Capability facts used in copy (client's own words, simplified)
Osmosis from a filter unit on mains/hydrant; telescopic soft brushes up to 12 m + high-pressure jet; no damage as with strong acids/abrasives; two mobile units (4 m³ osmosis/hour); four workers at once, up to 400 m²/hour *depending on dirt*; interior height work to 15 m with mobile platforms or battery "sky jacks"; above 12 m lifting baskets and HIAB lifts up to 40 m; aluminium anticorrosion coat, glass-façade polishing, Baumit façade painting; roofs and solar panels (felt or brush); advice: glass façades/roofs at least once a year, neglected ones need agents or scraping; floors cleaned to the instructions of makers (DLW, Forbo, Desso, Ege, Heuga, Besmer Sommer…); machines/agents of Tennant, Taski, Ghibli, Kunzle&Tasin, Nilfisk-Advance, Filmop, Ettore, Vileda; Buzil-Werk, Diversey, Ecolab, Kiehl, Akemi; mats: non-slip when wet, UV-colourfast, ASTM D 2859 fire tests.

### 2.4 References (transcribed from `research/assets/docs/reference.pdf` and `reference_pranje_fasad.pdf`, 28 May 2026) — see §5.8 for the data to paste.

### 2.5 Defects on the current site that we must not repeat
Nav labels not matching pages · typos ("Čistini servis", "izdelelek", "Heildeberg", "labaratorijev", "profesinalna") · clipped body text · keyword-stuffed subtitles · generic `<title>` · `hreflang` to foreign comex.si · `tel://041-616-147` · references only in PDF · stock slideshow · © 2023 · no real "Zaposlitev" or form. The page fixes all by construction.

### 2.6 What we do NOT have (never fabricate)
Headcount/revenue to publish, certificates, opening hours, director's name, testimonials, price list approval (an undated informational `cenik.pdf` exists — not shown), product/brand range of the trade side, staff photos with consent, vector logo, social links, case studies with metrics beyond the capability facts above, process description, response times.

---

## 3. Reference sites — what to take, what to avoid

| Site | Steal | Avoid |
|---|---|---|
| **total-system.si** (Ljubljana, "od 1992", family, 60+ staff — the closest comparable) | Logo wall + honest "list on request"; free-visit CTA | stock-card hero; "Razlika je v Totalu" style slogans |
| **cleaning.si** | Call + quote buttons always visible | stat counters ("1.823 strank"), ALL-CAPS headlines, certificate badge wall |
| **weclean.si** | Before/after as hard evidence; plain 3-step logic | informal "ti", shaky percentages |
| **onikos.si** | Named references, FAQ habit | "100 % garancija" |
| **danteservis.si** | — | emoji icons, "0+" counters, AI chat widget |
| **ocs.com/sg … window-facade-cleaning** | Lists access methods explicitly (MEWP, rope, gondola) and leads with safety; honest photos of workers at height | navy-gradient corporate banner, duplicated cards |
| **ch.issworld.com … industries/office** | Eyebrow → H2 → one-two sentence rhythm; repeated primary CTA | "Read more" links |
| **kaercher.com … commercial-window-cleaning** | Explaining *why* the method (pure water, no ladders) is better | catalogue sprawl |

Net direction: **technical-drawing clarity with a human wink.** Sector sites are all blue/green + stock + "100 %". Commex differentiates with measurable reach, 30 years of named clients and a measuring-instrument visual language.

---

## 4. Creative direction

### 4.1 Concept — "Doseg" (reach)
*Od tal do strehe.* The page is read like a building elevation with a ruler along it: floor (0 m) → ceilings (5 m) → ground-reach brushes (12 m) → interior platforms (15 m) → lifts (40 m) → roof. Every number on that ruler is a verified capability, not a counter. Section eyebrows are drawn as **dimension lines** (`01  Čiščenje prostorov ───┤ 0–5 m`). The one signature moment is the sticky **Višinomer** in the "Doseg" section (§4.7). The smiley appears small and often as a human signature (header, footer, one cameo on the ruler top), never as a giant mascot (only a 142 px raster exists).

### 4.2 Mood
Survey sheet / engineering drawing on cool paper, hi-vis yellow as the safety marker, navy ink, one red for tick marks. Confident, measured, a little playful through the wink. Dense with fact, generous with whitespace. Not corporate-glossy, not "eco green".

### 4.3 Palette (derived from the live site + logo; 3 hues + neutrals)
Logo yellow measured from pixels: **#FFE700**; site red #DA261C; site blue #0F1C8A.

```css
:root{
  /* hue 1 — navy/blue */
  --ink:#0B1450;          /* text, dark bands (17.1:1 on white, 15.7:1 on paper) */
  --blue:#0F1C8A;         /* brand blue: links, accents, focus on paper (13.5:1 on white) */
  --ink-2:#4A5275;        /* secondary text (7.0:1 on paper) */
  --ink-3:#5B6384;        /* tertiary/captions (5.4:1 on paper) – min size 14px */
  --on-dark:#F4F5F8;      /* text on navy (15.7:1) */
  --on-dark-2:#9FA8D6;    /* muted on navy (7.35:1) */
  /* hue 2 — hi-vis yellow (logo) */
  --hivis:#FFE700;        /* bands, markers, highlight; text on it = --ink (13.5:1) */
  /* hue 3 — signal red (site) */
  --red:#C41F16;          /* text-safe red on paper/white (5.4:1 / 5.9:1) */
  --red-brand:#DA261C;    /* tick marks & large decorative only (4.5:1 on paper) */
  --red-on-dark:#FF5A4F;  /* red on navy (5.55:1) */
  /* neutrals */
  --paper:#F4F5F8;        /* page ground, cool drawing-sheet grey */
  --white:#FFFFFF;
  --rule:#C9CEDD;         /* hairlines, decorative only (never as sole UI boundary) */
  --field:#4A5275;        /* form-field borders (≥3:1) */
}
```
Rules: yellow only for fills/bands/markers (text on yellow is always `--ink`); red never as text on yellow (3.9:1) and never on navy except `--red-on-dark`; blue text only on paper/white. Dark band rule lines: `rgb(244 245 248 / .22)`. Max one accent per component.

### 4.4 Typography (two faces, OFL, self-hosted, č š ž verified in the latin-ext files)
- **Headline and text size cap (platform rule, overrides any larger value in this prompt):** h1 max 64px, h2 max 40px, h3 max 28px at any viewport; lead and body text 16-18px, never above 18px. A hero headline takes at most about 3 lines at 1280px. Fluid `clamp()` values must respect these maxima. No oversized display type, except purely decorative glyphs.
- **Display / labels: Archivo Variable** (`@fontsource-variable/archivo`, axes **wght 100–900 + wdth 62–125**). Headlines at `wdth` 72–80, weight 780–820 (condensed signage); labels/eyebrows at `wdth` 118, weight 650, tracking .14em, uppercase (labels only). Drive width with `font-variation-settings: "wdth" 76` (works regardless of the @font-face descriptor); also pass `declarations: [{ prop: "font-stretch", value: "62% 125%" }]` to `next/font/local`.
- **Text: Atkinson Hyperlegible Next Variable** (`@fontsource-variable/atkinson-hyperlegible-next`, wght 200–800, normal only). Body 400, strong 600–700. Chosen for legibility of numerals/units and long Slovenian words.
- Files (download once with curl into `src/fonts/`, no npm dependency, no CDN at runtime):
  - `https://cdn.jsdelivr.net/npm/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2` (≈90 kB)
  - `https://cdn.jsdelivr.net/npm/@fontsource-variable/archivo/files/archivo-latin-ext-wdth-normal.woff2` (≈86 kB, contains č š ž)
  - `https://cdn.jsdelivr.net/npm/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2` (≈34 kB)
  - `https://cdn.jsdelivr.net/npm/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2` (≈19 kB, contains č š ž)
- **Dual-file pattern (copy from `sites/klingroup/src/lib/fonts.ts`):** four `localFont` instances (`displayLatin`, `displayExt`, `textLatin`, `textExt`), each `display: "swap"`, `adjustFontFallback: false` (otherwise the generated Arial fallback sits before the ext family and č š ž render in Arial), `preload: true` on all four (č š ž are above the fold). CSS stacks: `--ff-display: var(--ff-display-latin), var(--ff-display-ext), system-ui, sans-serif;` same for text. Export `fontVariables` and put it on `<html className>`.
- Fluid scale (px at 1280): `--t-display: clamp(2.75rem, 1.2rem + 6.4vw, 6.25rem)` (hero H1, lh .92); `--t-h2: clamp(1.9rem, 1.1rem + 2.8vw, 3.5rem)` (lh 1.02, Archivo wdth 80/760); `--t-h3: clamp(1.2rem, 1rem + .7vw, 1.6rem)` (Archivo wdth 90/700); `--t-lead: clamp(1.125rem, 1.02rem + .45vw, 1.375rem)` (Atkinson 400, lh 1.5, max 56ch); `--t-body: 1.0625rem` (lh 1.6, max 62ch); `--t-small: .9375rem`; `--t-label: .75rem`. Numerals in rulers/tables: `font-variant-numeric: tabular-nums`. No all-caps headlines. `title()` `em` renders `font-style: normal; color: var(--blue); box-shadow: inset 0 -.14em 0 var(--hivis);` (hi-vis marker line under the word; on dark: colour `--hivis`, no underline).

### 4.5 Layout, spacing, shape
- 12-column grid, container max **1280 px**, inline padding `clamp(1rem, 4vw, 3rem)`, gutter 24 px (16 px < 640). Section block padding `clamp(4.5rem, 3rem + 6vw, 9rem)`. 4 px base: `--s-1…--s-9` = 4, 8, 12, 16, 24, 32, 48, 72, 112.
- Deliberate asymmetry: text columns 1–6/7, evidence columns 8–12; oversized numerals; hairline rules (1 px `--rule`); numbered index rows. No centred-everything. No identical three-card rows (the 4 areas are an editorial index list, not cards).
- **Radii:** 2 px on plates, buttons, inputs; 0 elsewhere; no pills except the 8 px focus dot. **Elevation:** none. The only shadow is the primary button's hard offset block (`4px 4px 0 var(--hivis)`) on hover/focus. Plates are framed by a 1 px `--ink` border + 6 px `--white` mat.
- Dimension-line motif component (`.dim`): flex row, label left, hairline 1 px growing to fill, end-tick 10 px (`--red-brand`), value label right. Used for every section eyebrow and in the Doseg gauge.
- Rhythm of grounds: hero **paper** → proof strip **white** → areas **paper** → prostori **white** → tla **paper** → **Doseg navy** → oprema **white** → reference **paper** → podjetje **white** → zaposlitev **paper** → kontakt **hi-vis yellow / white split** → footer **navy**.

### 4.6 Imagery approach & photo shot list
Real photos are modest (≤ 1180 px) and of mixed provenance → show them as **numbered plates** ("Sl. 01", caption under, 1 px frame, never full-bleed, max display width 560 px except the hero plate and the 15 m strip). Light, consistent grade: `filter: saturate(.92) contrast(1.02)` only. No duotones. Everything else is art-directed **SVG/CSS** drawn from data: hero ruler, Doseg elevation, rhythm week strips, reference timeline bars, mat pattern. See §7 for the exact file → slot mapping.

**Shot list to hand to the client (goes into HANDOFF):** (1) crew in hi-vis next to the lift platform with the building in frame (3:2, 4:5); (2) telescopic-pole washing a glass façade from ground, low angle (3:2); (3) before/after of one façade or roof, same framing (1:1 pair); (4) floor machine on marble/terrazzo with reflections (3:2); (5) osmosis mobile unit + hydrant hookup (3:2); (6) crew vehicles in front of Kočevarjeva 3 (16:9); (7) team portrait for the Podjetje block (3:2, with consent); (8) a stocked shelf/display of mats, agents, machines for the Trgovina block (4:3); (9) vector or ≥ 512 px logo; (10) crew with machines indoors in a production hall (16:9).

### 4.7 Signature element — **Višinomer** (sticky height gauge, section `#doseg`, dark navy)
- Layout ≥ 900 px: `grid-template-columns: minmax(280px, 5fr) 7fr`. Left: **sticky** SVG gauge (`position: sticky; top: calc(var(--header-h) + 24px); height: calc(100svh - var(--header-h) - 48px)`). Right: ordered list of six steps (§5.5), each at least `70svh` tall, text vertically centred.
- Gauge SVG (`viewBox="0 0 240 640"`, 14 user-units per metre, 0 m at y = 600, 40 m at y = 40): right-hand ruler line at x = 196 with a tick every metre (4 px), every 5 m (12 px) with numerals 0…40 (numerals only, so lint-safe; the unit label `{unit}` from content is drawn once at the top), three outlined silhouettes drawn left of the ruler in hairline `--on-dark` at 40 % opacity: **hall** (5 m high, x 16–66), **office block** (15 m, x 76–134, windows grid), **tower** (40 m, x 144–184, windows grid, roof zig-zag with solar-panel hatch). Ground line y = 600 across the width.
- **Marker:** horizontal 1.5 px `--hivis` line across the whole drawing plus a yellow flag (rect 2 px radius, `--ink` text `{badge}`) at the ruler. It moves with `transform: translateY(calc(var(--h) * -14px))` (transition 800 ms `--ease-out`). Step → height: 0, 5, 12, 15, 40, 40 (data in `src/data/doseg.ts`: `{ h: number; plate?: keyof typeof images }[]`).
- Active step highlight (opacity/stroke-colour only): step 0 ground line; 5 → hall outline `--hivis`; 12 → office block + a diagonal "telescopic pole" line from ground to y(12 m); 15 → small platform box at y(15 m) on the office block; 40 → tower + lifting-basket box at top + HIAB boom line; roof → tower roof + solar hatch. Inactive outlines at 40 % opacity.
- Activation: `IntersectionObserver` on the six `<li data-step>` with `rootMargin: "-45% 0px -45% 0px"` sets `data-active="<index>"` on the section; CSS reads it. No scroll listeners, no scroll-jacking, native scroll only.
- < 900 px: grid `48px 1fr`; gauge becomes a slim sticky ruler (silhouettes hidden, ruler + numerals + marker only); steps full width.
- Reduced motion: no transitions (marker jumps), all text visible, nothing hidden by default. No-JS: all steps visible, marker at 0.
- The gauge is decorative (`aria-hidden="true"`); every number is also in step text, so screen-reader users lose nothing.
- Also ties to the hero: the hero plate carries the same ruler (5 ticks 0/5/12/15/40) as a teaser.

### 4.8 Secondary interactions
- **Rhythm strips** (section prostori): three rows (Vsakodnevno / Tedensko / Periodično) each with a decorative 5-cell week strip (5 filled / 1 filled / dashed outlines) and the client's own task lists; hover/focus highlights the row's rule in `--blue`.
- **Reference timeline** (section reference): horizontal bars per long-running client on a 1994–2025 axis (computed from data), bars reveal with `scaleX` from the left (origin left), tabular fallback for assistive tech.
- Header scroll-spy (IntersectionObserver) marks the current section link with a hi-vis underline.

### 4.9 Motion language
Purposeful and measured: reveals = opacity 0→1 + `translateY(16px)→0`, 600 ms `cubic-bezier(.2,.7,.2,1)`, stagger 60 ms via inline `--d`; line "draws" = `scaleY/scaleX` on 1 px elements; marker translate. **Only transform and opacity animate.** Everything inside `@media (prefers-reduced-motion: no-preference)`; with reduced motion all content is visible instantly. No parallax, no scroll-jacking, no bouncing/spring easing, no auto-playing anything. Copy `RevealObserver` from `sites/klingroup/src/components/RevealObserver.tsx` (no route re-scan needed on a single page; keep it for hydration). Hover: 200 ms colour/underline changes only.

### 4.10 Iconography
No icon set. Three tiny custom marks drawn on one 24 px grid with 1.5 px strokes, square caps (arrow →, plus, external-link arrow) plus the dimension tick. Phone/mail are text links. No emoji, ever.

### 4.11 Voice
Short, declarative, concrete, unit-bearing ("do 12 m", "do 400 m² na uro, odvisno od umazanije"). Outcome in plain words, no superlatives ("najboljši", "vrhunski" banned). Humour only through the logo's wink — never in copy.

### 4.12 Anti-"AI-site" blacklist (reject in review)
No purple/blue gradients, glass/blur blobs or floating decorative shapes · no emoji or stock icon packs (Lucide/Heroicons) · no row of three icon cards as the main idea · no gradient headline text · no "vrhunska kakovost / inovativne rešitve / celovite rešitve po meri / strokovno in zanesljivo" filler · no fake counters (animated "1000+", "100 %") — every number is a static verified capability · no stock people/spray bottles · no default Tailwind/shadcn look, identical shadows/radii everywhere or pill buttons · no spring/bounce animation · no Inter/Roboto/Arial/Poppins/system-ui as the *designed* face · no "ISO" or "certificirano" badges · no testimonials · no chat widgets.

---

## 5. Page spec (one page, `src/app/page.tsx` composes section components)

Heading outline: one `h1` (hero); `h2` per section; `h3` for sub-blocks. Landmarks: `<header>`, `<nav aria-label>`, `<main id="main">`, `<footer>`. Section ids: `prostori`, `tla`, `doseg`, `oprema`, `reference`, `podjetje`, `zaposlitev`, `kontakt` (+ `#vrh`, `#storitve`).

**Copy tables:** `key | final Slovenian text | max chars`. These are the `content.ts` defaults; labels in the admin are English; defaults respect `max`. `{…}` marks content-driven interpolation done in code (never as JSX literals). Texts shown as `—` are intentionally empty (component hides itself).

**Trailing/leading spaces matter:** `title.before` values end with one space (`"Čistimo od tal do "`, `"Kako visoko "`); the markdown table strips them, so add the single space in code. Do not use `placeholder` attributes on form fields (visible labels only; keeps the grep list clean).

### 5.0 Meta (`meta`)
| key | text | max |
|---|---|---|
| title | Commex Service Group \| Čistilni servis Novo mesto | 60 |
| description | Čiščenje poslovnih in proizvodnih prostorov, strojna nega tal ter pranje fasad do 40 m višine. Čistilni servis iz Novega mesta že od leta 1992. | 160 |

### 5.1 Header (`brand`, `nav`, `contact`)
Behaviour: thin **utility bar** ≥ 1024 px (navy, `--on-dark`): address · phone · e-mail (links). Main header: logo (PNG ≤ 71 px + wordmark "Commex" in Archivo wdth 80/800 with "Service Group" in label style beneath), nav links (anchors) with scroll-spy, primary button "Povpraševanje" → `#kontakt`; < 1100 px: phone button (tel) + "Meni" button opening a full-screen overlay (focus trap, Esc closes, body scroll locked, large Archivo type, links + phone + e-mail). Sticky; compacts (padding −40 %) after 24 px scroll. Skip link first in `<body>`.

| key | text | max |
|---|---|---|
| brand.name | Commex | 30 |
| brand.sub | Service Group | 30 |
| brand.legalName | COMMEX SERVICE GROUP Storitve in trgovina d.o.o. | 80 |
| brand.logoAlt | Logotip Commex: rumen obraz, ki namiguje | 80 |
| brand.homeLabel | Commex, na vrh strani | 60 |
| nav.prostori | Čiščenje | 24 |
| nav.tla | Tla in kamen | 24 |
| nav.doseg | Višina | 24 |
| nav.oprema | Oprema | 24 |
| nav.reference | Reference | 24 |
| nav.podjetje | Podjetje | 24 |
| nav.kontakt | Kontakt | 24 |
| nav.cta | Povpraševanje | 30 |
| nav.call | Pokličite | 20 |
| nav.menu | Meni | 16 |
| nav.openMenu | Odpri meni | 40 |
| nav.closeMenu | Zapri meni | 40 |
| nav.mainNav | Glavna navigacija | 40 |
| nav.mobileNav | Navigacija v meniju | 40 |
| nav.utilBar | Kontaktni podatki podjetja | 50 |
| nav.skip | Preskoči na vsebino | 40 |
| contact.street | Kočevarjeva ulica 3 | 60 |
| contact.city | 8000 Novo mesto | 40 |
| contact.phoneDisplay | (07) 393 31 11 | 24 |
| contact.phoneTel | +38673933111 | 20 |
| contact.mobileDisplay | 041 616 147 | 24 |
| contact.mobileTel | +38641616147 | 20 |
| contact.email | info@commex.si | 60 |
| contact.mapUrl | https://www.google.com/maps/search/?api=1&query=Ko%C4%8Devarjeva+ulica+3+Novo+mesto | 300 |
| contact.addressLabel | Naslov | 20 |
| contact.phoneLabel | Telefon | 20 |
| contact.mobileLabel | Mobilni telefon | 24 |
| contact.emailLabel | E-pošta | 20 |
| contact.mapLabel | Odpri zemljevid | 30 |

### 5.2 Hero (`hero`) — paper ground, `id="vrh"`
Purpose: state the offer and the reach in one line, show a real job, give two ways to act. Layout: left cols 1–7: eyebrow (dimension-line style, no value label), H1 `title()` (before / em / after), lead, buttons (primary hard-offset navy button, secondary text link with arrow). Right cols 8–12: **hero plate** (aspect 4/5, `next/image` with `priority`, imported `visina-dvizna-ploscad-fasada-1180.jpg`, `object-position: 85% 20%`) with the **ruler** on its right edge: 1 px line, ticks, five tags at 0/5/12/15/40 m positioned `bottom: calc(h / 40 * 100%)`, yellow tag at 40; caption under: "Sl. 01 · {caption}". The 142 px smiley sits at the ruler top (48 px) as a cameo. If the image is missing the plate renders the SVG elevation from §4.7 instead.
| key | text | max |
|---|---|---|
| eyebrow | Čistilni servis · Novo mesto · od leta 1992 | 60 |
| title.before | Čistimo od tal do  | 40 |
| title.em | strehe | 30 |
| title.after | , do 40 metrov višine. | 40 |
| lead | Commex Service Group skrbi za poslovne, proizvodne in javne prostore na Dolenjskem, v Posavju in Beli krajini. Redno čiščenje, strojna nega tal in pranje fasad na višini pri enem izvajalcu. | 260 |
| primary | Zahtevajte ponudbo | 40 |
| secondary | Ali pokličite | 30 |
| photo.alt | Delavec na dvižni ploščadi pere fasado poslovne stavbe | 120 |
| photo.caption | Pranje fasade z dvižne ploščadi | 80 |
| plateLabel | Sl. | 8 |
| rulerLabel | Lestvica višine v metrih | 60 |
`secondary` is followed by the phone number from `contact.phoneDisplay` rendered as `tel:` link. `primary` = `mailto:{contact.email}?subject={mailSubject}` (`contactForm.mailSubject`).

### 5.3 Proof strip (`proof`) — white, 1 px top/bottom rules, 4 cells (2×2 on mobile)
Only verified facts, no counters, no animation of numbers.
| key | text | max |
|---|---|---|
| items[0].value | Od 1992 | 20 |
| items[0].label | na trgu v Novem mestu | 60 |
| items[1].value | Srebrna plaketa | 24 |
| items[1].label | Obrtno-podjetniške zbornice Slovenije za 25 let dela v obrti | 90 |
| items[2].value | Do 40 m | 20 |
| items[2].label | pranje fasad na višini z dvižnimi košarami in dvigali | 70 |
| items[3].value | Dolenjska, Posavje, Bela krajina | 40 |
| items[3].label | območje dela; po dogovoru po vsej Sloveniji | 70 |
| plaqueAlt | Logotip Obrtno-podjetniške zbornice Slovenije | 80 |
Cell 2 optionally shows `ozs-plaketa-logo-181x74.jpg` (≤ 120 px wide on a white tile); hide the image if the client prefers text only.

### 5.4 Areas index (`areas`, `id="storitve"`) — paper
Purpose: present the group's four business lines clearly, as one editorial index (big numerals, hairlines, hover = row shifts 8 px and the number turns `--blue`; the whole row is the anchor link; `Več` + arrow at right).
| key | text | max |
|---|---|---|
| eyebrow | Področja dela | 40 |
| title | Štiri področja dela pod isto streho | 70 |
| lead | Od vsakodnevnega čiščenja pisarn do pranja fasad z dvigali, pa tudi svetovanje pri nakupu opreme. | 180 |
| items[0].n | 01 | 4 |
| items[0].name | Čiščenje prostorov | 40 |
| items[0].summary | Vsakodnevno, tedensko in periodično čiščenje poslovnih in proizvodnih prostorov, generalna čiščenja in čiščenje po gradnji. | 150 |
| items[1].n | 02 | 4 |
| items[1].name | Tla in kamen | 40 |
| items[1].summary | Strojno čiščenje vseh vrst tal, brušenje in nega naravnega kamna ter oljenje lesenih talnih oblog. | 150 |
| items[2].n | 03 | 4 |
| items[2].name | Višinska dela | 40 |
| items[2].summary | Okna, fasade, strehe in sončne celice: do 12 m neposredno s tal, do 40 m z dvižnimi košarami in dvigali. | 150 |
| items[3].n | 04 | 4 |
| items[3].name | Trgovina in zastopstvo | 40 |
| items[3].summary | Svetovanje pri nakupu čistil, pripomočkov, sesalne tehnike in čistilnih strojev ter predpražniki. | 150 |
| items[i].href | #prostori · #tla · #doseg · #oprema (data, not copy) | — |
| open | Več | 16 |

### 5.5 Čiščenje prostorov (`prostori`, `id="prostori"`) — white
Purpose: the core revenue line — scope in the client's own task lists. Layout: header (dim `0–5 m`), left cols 1–5: lead + the 3 "special" blocks as a definition list; right cols 6–12: **Rhythm** component (3 rows) then, below, **Generalno čiščenje** checklist (2 columns ≥ 900 px, numbered with hairlines). No photo here; the week strips are the visual.
| key | text | max |
|---|---|---|
| eyebrow | 01 · Čiščenje prostorov | 40 |
| dim | 0–5 m | 12 |
| title | Čiščenje poslovnih prostorov v treh ritmih | 70 |
| lead | Obseg se ravna po prostoru: kar je treba vsak dan, kar vsak teden in kar le občasno, a temeljito. | 200 |
| rhythm[0].name | Vsakodnevno | 24 |
| rhythm[0].tag | Od ponedeljka do petka | 30 |
| rhythm[0].tasks[0] | čiščenje sanitarij | 90 |
| rhythm[0].tasks[1] | sesanje ali pomivanje talnih površin v vseh prostorih | 90 |
| rhythm[0].tasks[2] | praznjenje košev za smeti in prenos v zabojnike, s poudarkom na ločevanju | 90 |
| rhythm[0].tasks[3] | čiščenje stavbnega in pisarniškega pohištva | 90 |
| rhythm[0].tasks[4] | brisanje prahu z vseh delovnih površin | 90 |
| rhythm[1].name | Tedensko | 24 |
| rhythm[1].tag | Enkrat na teden | 30 |
| rhythm[1].tasks[0] | menjava vrečk v koših za smeti | 90 |
| rhythm[1].tasks[1] | odstranjevanje pajčevine, čiščenje toplotnih in svetlobnih teles | 90 |
| rhythm[1].tasks[2] | temeljitejše čiščenje sanitarij in bolj obremenjenih mest | 90 |
| rhythm[1].tasks[3] | čiščenje notranjih okenskih polic, parapetov in druge pomožne ter tehnične opreme | 90 |
| rhythm[2].name | Periodično | 24 |
| rhythm[2].tag | Po dogovoru | 30 |
| rhythm[2].tasks[0] | čiščenje okenskih stekel, znotraj in zunaj | 90 |
| rhythm[2].tasks[1] | čiščenje žaluzij, senčnikov in rolet | 90 |
| rhythm[2].tasks[2] | čiščenje omar v hodnikih in pisarnah, brisanje prahu nad dosegom rok | 90 |
| rhythm[2].tasks[3] | dezinfekcija sanitarij in sanitarnih elementov | 90 |
| rhythm[2].tasks[4] | strojno čiščenje talnih površin za obnovo ali vzdrževanje premazov | 90 |
| general.title | Generalno čiščenje | 40 |
| general.lead | Za svež videz poslovnega prostora. Opravi ga ekipa, ki je za stroje in postopke posebej usposobljena. | 160 |
| general.items[0] | strojno generalno čiščenje tal z dodatno emulzijsko zaščito (vinaz, PVC, keramika, kamen) | 120 |
| general.items[1] | strojno čiščenje tekstilnih talnih oblog in ekstrakcijsko globinsko čiščenje oblazinjenega pohištva | 120 |
| general.items[2] | čiščenje oken z obeh strani | 120 |
| general.items[3] | čiščenje na višini: slepa okna, steklene in aluminijaste fasade, senčniki, žaluzije, svetlobni napisi | 120 |
| general.items[4] | loščenje lesenega, usnjenega in umetnega pohištva | 120 |
| general.items[5] | temeljito čiščenje stavbnega in pisarniškega pohištva | 120 |
| general.items[6] | čiščenje vodoodpornih stenskih površin, suho in mokro | 120 |
| general.items[7] | generalna dezinfekcija vseh sanitarij | 120 |
| special[0].name | Industrijski obrati | 40 |
| special[0].text | Čiščenje v farmacevtski, avtomobilski, lesnopredelovalni in tekstilni industriji: tehnična čiščenja pred predajo obratov uporabniku in remonti proizvodnih linij. | 220 |
| special[1].name | Trgovsko poslovni centri | 40 |
| special[1].text | Notranje površine nakupovalnih središč in strojno pometanje zunanjih površin. | 220 |
| special[2].name | Po gradbenih delih | 40 |
| special[2].text | Finalno čiščenje novozgrajenih in prenovljenih objektov pred vselitvijo, tudi v medfazi pred tehničnim prevzemom. | 220 |
| weekAria | Prikaz pogostosti čiščenja | 60 |
Week strip = 5 decorative cells (`aria-hidden`), filled 5 / 1 / 0 (dashed outlines for "Po dogovoru"); no weekday labels (the day of the weekly task is not stated).

### 5.6 Tla in kamen (`tla`, `id="tla"`) — paper
Purpose: specialised floor and stone work, shown with real machine photos as plates. Layout: header (dim `0 m`); lead; three entries as stacked rows (number, name, text) at cols 1–6; right cols 7–12: three plates staggered (A large, B and C smaller offset) with captions "Sl. 02 …"; the manufacturer line as a ruled footnote.
| key | text | max |
|---|---|---|
| eyebrow | 02 · Tla in kamen | 40 |
| dim | 0 m | 12 |
| title | Tla in kamen: strojno čiščenje, obnova in zaščita | 70 |
| lead | Delamo po navodilih proizvajalcev talnih oblog, med drugim DLW, Forbo, Desso, Ege, Heuga in Besmer Sommer. | 200 |
| items[0].name | Strojno čiščenje tal | 40 |
| items[0].text | Tekstilne obloge, PVC in guma, keramika in neglazirane ploščice, terazzo, tlakovci in epoksidne površine. Strojno ribanje, odstranjevanje starih premazov in nanos novih zaščitnih premazov. | 260 |
| items[1].name | Obnova in nega naravnega kamna | 40 |
| items[1].text | Marmorju in terazzu vrnemo prvotni sijaj z brušenjem po sistemu Kunzle&Tasin iz Italije. Sledita impregnacija in nega. | 260 |
| items[2].name | Oljenje lesenih talnih oblog | 40 |
| items[2].text | Parket in druge lesene površine zaščitimo z naravnimi olji, najpogosteje z lanenim. Sušeča olja v približno 24 urah naredijo suh film, po katerem je že mogoče hoditi. | 260 |
| plates[0].alt | Poliran kamnit tlak velike avle z odsevi svetil | 120 |
| plates[0].caption | Poliran kamnit tlak v avli | 80 |
| plates[1].alt | Brusilni stroj na kamnitem tlaku | 120 |
| plates[1].caption | Strojno brušenje kamnitega tlaka | 80 |
| plates[2].alt | Stroj za brušenje na svetlem marmornem tlaku | 120 |
| plates[2].caption | Brušenje marmornih tal | 80 |

### 5.7 Doseg — Višinomer (`doseg`, `id="doseg"`) — NAVY, signature (§4.7)
Header on dark (dim `5–40 m`, em in `--hivis`), lead, then the stage (gauge + six steps), then the note and two plates (before/after, 15 m strip) inside the steps at their height (see `plate` in data). Plate `Sl. 04` before/after is placed in step 12; `Sl. 05` wide strip in step 15; roof photo in the roof step; façade-with-pole 579 px photo in step 12 or 40 (design choice; one plate per step max, none for step 0 and 5).
| key | text | max |
|---|---|---|
| eyebrow | 03 · Višinska dela | 40 |
| dim | 5–40 m | 12 |
| title.before | Kako visoko  | 30 |
| title.em | segamo | 30 |
| title.after | — | 30 |
| lead | Fasade, okna in strehe pomivamo z demineralizirano vodo (osmozo), mehkimi krtačami in visokotlačnim curkom. Odpadna voda ne vsebuje strupenih snovi. Višina določa le opremo. | 320 |
| unit | m | 6 |
| steps[0].badge | 0 m | 12 |
| steps[0].name | Tla | 40 |
| steps[0].text | Od tekstilnih oblog in PVC do marmorja in terazza: stroji, premazi in impregnacije. | 260 |
| steps[1].badge | Do 5 m | 12 |
| steps[1].name | Stropi in stene | 40 |
| steps[1].text | Čiščenje stropov in stenskih oblog do višine 5 m. Višje delamo z orodji in dvigali po dogovoru. | 260 |
| steps[2].badge | Do 12 m | 12 |
| steps[2].name | S tal, brez odra | 40 |
| steps[2].text | Teleskopske mehke krtače in visokotlačni vodni curek z osmozo segajo do 12 m neposredno s tal. Brez kislih in abrazivnih sredstev fasada ostane nepoškodovana. Štirje delavci hkrati v eni uri operejo do 400 m² površin, odvisno od umazanije. | 320 |
| steps[3].badge | Do 15 m | 12 |
| steps[3].name | Notranjost, z ploščadi | 40 |
| steps[3].text | Notranja čiščenja na višini do 15 m s premičnimi delovnimi odri ali baterijskimi dvižnimi ploščadmi (sky jack). | 260 |
| steps[4].badge | Do 40 m | 12 |
| steps[4].name | Z dvigali | 40 |
| steps[4].text | Nad 12 m uporabljamo strojne dvižne košare in dvigala HIAB, do višine 40 m. Pomijemo aluminijaste, steklene, kamnite in druge pralne fasade. Po želji nanesemo antikorozijsko zaščito na aluminij, spoliramo steklene fasade ali prebarvamo fasade Baumit. | 340 |
| steps[5].badge | Streha | 12 |
| steps[5].name | Strehe in sončne celice | 40 |
| steps[5].text | Čistimo vse vrste strešnih kritin in pomivamo sončne celice z osmozo, s filcem ali s krtačami. | 260 |
| note | Steklene fasade in strešne kritine priporočamo čistiti vsaj enkrat na leto. Če so bile zanemarjene več let, je postopek zahtevnejši. | 200 |
| plates[0].alt | Fasadna plošča pred in po pranju: levo umazana, desno čista | 120 |
| plates[0].caption | Fasada pred in po pranju | 80 |
| plates[1].alt | Delavec v oranžni dvižni košari čisti stekleno ograjo | 120 |
| plates[1].caption | Čiščenje stekla z dvižne košare | 80 |
| plates[2].alt | Temna fasada, ki jo delavec s teleskopsko palico pomiva s tal | 120 |
| plates[2].caption | Pranje s tal s teleskopsko palico | 80 |
| plates[3].alt | Delavec v beli zaščitni obleki na strešni kritini | 120 |
| plates[3].caption | Čiščenje strešne kritine | 80 |
| gaugeAria | Lestvica višine od 0 do 40 metrov | 60 |

### 5.8 Trgovina in zastopstvo (`oprema`, `id="oprema"`) — white
Purpose: show the second business line without inventing a catalogue. Layout: header (no dim); two entries side by side (cols 1–6 / 7–12) over a SVG door-mat pattern (dense hairline loop grid) band; CTA row. A `brands` list slot ("Zastopstva in blagovne znamke") exists but is hidden while empty.
| key | text | max |
|---|---|---|
| eyebrow | 04 · Trgovina in zastopstvo | 40 |
| title | Oprema in svetovanje pri nakupu | 70 |
| lead | Z lastnim sistemom čiščenja povezujemo storitve, sanitarno-higienske rešitve in svetovanje pri nakupu opreme. | 220 |
| items[0].name | Čistila, pripomočki in stroji | 40 |
| items[0].text | Svetujemo pri izbiri čistil, pripomočkov, sesalne tehnike in čistilnih strojev, tudi na podlagi lastnih izkušenj s stroji in sredstvi, ki jih uporabljamo pri delu. | 260 |
| items[1].name | Predpražniki in tekači | 40 |
| items[1].text | Zunanji in notranji predpražniki zmanjšajo vnos nečistoč in vode ter tveganje zdrsov. Zunanji, iz vinilnih zank, so nedrseči tudi ob vlagi, barve na UV-žarkih ne bledijo, čistimo pa jih s sesanjem ali pranjem. | 280 |
| brands.title | Zastopstva in blagovne znamke | 40 |
| brands.items | — (list, max 12; hidden when empty) | 40 |
| cta | Povprašajte o opremi | 40 |
`cta` → `mailto:{email}?subject={contactForm.mailSubjectEquipment}` (`Povpraševanje: oprema`, max 60).

### 5.9 Reference (`reference`, `id="reference"`) — paper
Purpose: 30 years of named continuity — the strongest proof. Layout: header; two-column: left = "Zaupali so nam" typographic list (13 names, 2 cols, hairlines); right/below = **Timeline** (full width ≥ 900 px) with 37 rows; below that "Pranje oken, žaluzij in fasad" as a 3-column list ≥ 900 px. If the client later supplies logos, a `logo` slot per current client exists (hidden). Names are third-party trademarks shown by the client itself; the preview uses text only (no logos).
| key | text | max |
|---|---|---|
| eyebrow | Reference | 40 |
| title | Naročniki od leta 1994 do danes | 70 |
| lead | Seznam objavlja podjetje samo. Pri nekaterih naročnikih je naveden čas sodelovanja. | 160 |
| current.title | Zaupali so nam | 40 |
| timeline.title | Dolgoletna sodelovanja | 40 |
| timeline.lead | Obdobje sodelovanja, kot ga navaja podjetje. | 120 |
| timeline.caption | Naročniki in obdobje sodelovanja | 80 |
| timeline.fromLabel | od | 8 |
| timeline.toLabel | do | 8 |
| facade.title | Pranje oken, žaluzij in fasad: izbrani objekti | 80 |
| facade.more | In še veliko manjših objektov po vsej Sloveniji. | 120 |

**Data to paste (content lists; defaults exactly as below; fix capitalisation, keep as published):**
- `current` (13, max 30 in list): KRKA, tovarna zdravil, d.d., Novo mesto · ADRIA MOBIL, Novo mesto · Adria mobil, Bič · Avto hiša Slak, Trebnje in Novo mesto · Sparkasse d.d., PE Novo mesto · GZDBK, Novo mesto · OZS-OOZ, Novo mesto · Fibran Nord, Novo mesto · Komunala Novo mesto · HYB d.o.o., Šentjernej · Medle d.o.o., Novo mesto · DCB, Novo mesto · Steklarstvo Šiško. (Dropped from the PDF: "Heildeberg Novo mesto" — probable typo; open question.)
- `past` (list of `{name, from, to}`; `from`/`to` are text digits parsed with `Number`, guard NaN; **sort at render by `to` desc, then `from` asc**; axis min/max computed from data):
  GVS d.d. 2016–2025 · TI Automotive 2018–2025 · Intertour 2005–2025 · STV+ 2021–2025 · Loging rent 2014–2025 · Keragrad 2015–2025 · ŠD Livada 2022–2024 · ZM d.d., PE Novo mesto 2003–2016 · TPC Hedera, Novo mesto 2000–2014 · Delavska hranilnica d.d., PE Novo mesto 2005–2014 · Dolenjski list, Novo mesto 2008–2012 · NLB d.d., Podružnica Dolenjske in Bele krajine 2000–2008 · ONC Spar 2004–2008 · GURS, OE Novo mesto 2006–2009 · Tabakum 2008–2010 · Merkur d.d., TPC Novo mesto 2001–2006 · ZZZS, PE Novo mesto, Trebnje, Črnomelj, Metlika 2005–2006 · Kraš d.o.o., Novo mesto 1996–2006 · SKB Leasing d.o.o., PE Novo mesto 2002–2006 · MPRS-ZPKZ, Dob pri Mirni 1999–2006 · Bartog, Trebnje 2003–2006 · Avto BHS, Ljubljana 2005–2006 · ILIR-CANON d.o.o., Ljubljana 2002–2005 · INTERUROPA d.d. 2000–2005 · ATAC ŠPORT ELAN, trgovina Novo mesto 2003–2005 · ERA d.d. 2004–2005 · Hotel Krka 1998–2001 · Dolenjske pekarne d.d. 1995–2000 · Kovinotehna d.d. 1996–2000 · Pohorje Mirna d.d. 1998–2000 · Begrad d.d. 1997–2000 · Pionir Standard d.d. 1996–2000 · AH Pionir Renault 1997–2000 · SKB d.d., PE Trebnje 1998–2002 · TPC Novi trg, Novo mesto 1997–1999 · ELES, OE Novo mesto 1997–1998 · Novotehna d.d. 1994–2000. (The PDF lists MPRS-ZPKZ twice, 1999–2006 and 1998–2003; the first is used. Max 60 items.)
- `facade` (list text, max 40, 23 names): Krka d.d., Novo mesto · Adria Mobil, Novo mesto · Komunala Novo mesto · Gimnazija Novo mesto · Gimnazija Brežice · Srednja ekonomska šola Novo mesto · Občina Mokronog-Trebelno · Zdravstveni dom Trebnje · Zdravstveni dom Brežice · Kontrola zračnega prometa Brnik · OŠ Center Novo mesto · OŠ Škocjan · OŠ Ljubljana Črnuče · Glasbena šola Vrhnika · OŠ Maribor · OŠ Škofja Loka – mesto · Advant, Ljubljana · AB hiše, Ljubljana · Tipteh, Ljubljana · Hotel Mons, Ljubljana · NIKO, Železniki · SIBO, Škofja Loka · Bossplast, Grosuplje.

Timeline rendering: `<ol class="tl">`; each `<li>` = name (left col, 220 px ≥ 900 px; stacked above the bar < 900 px) + track (relative, height 10 px, hairline baseline) with a bar `left: (from-min)/(max-min)*100%; width: (to-from)/(max-min)*100%` (min width 6 px) in `--blue`; bars ending at the latest year have a `--red-brand` end cap. Axis row at the top with decade ticks (1994, 2000, 2010, 2020, 2025: numerals only) and a hairline grid. Visually-hidden text per row: `{name}, {fromLabel} {from} {toLabel} {to}`. Bars reveal `scaleX(0→1)` origin left, stagger 25 ms, once. Hover/focus on a row: name `--blue`, bar `--ink`.

### 5.10 Podjetje (`podjetje`, `id="podjetje"`) — white
Purpose: the human and historical anchor, built only from the company's own words. Layout: header; left cols 1–6: three paragraphs; right cols 8–12: large pull quote (Archivo wdth 78, `--t-h2`, quote mark as typographic glyph) with source line, the **plaque callout** (OZS logo tile + text), and below full width a ruled **"Delamo s"** names strip (equipment + agents, as plain text with `·` separators; third-party names, no logos).
| key | text | max |
|---|---|---|
| eyebrow | Podjetje | 40 |
| title | Podjetje v domači lasti, v Novem mestu od leta 1992 | 80 |
| p1 | Commex se ukvarja z vsemi vrstami čiščenj, še posebej s čiščenjem na višini. Najbolj smo dejavni na Dolenjskem, v Posavju in Beli krajini, po dogovoru pa delamo po vsej Sloveniji. | 320 |
| p2 | Naše poslanstvo je uporabnikom omogočiti udobno bivanje in zdravo okolje. Z naložbami v nove tehnologije in posebne storitve smo skupaj s partnerji razvili lasten sistem čiščenja. | 320 |
| p3 | Pri novih strankah začnemo po človeški plati, šele nato po tehnični. Posel so ljudje. | 200 |
| quote | Ljudje smo posel in ne obratno. | 80 |
| quoteSource | Iz predstavitve podjetja pri OOZ Novo mesto | 60 |
| plaque.title | Srebrna plaketa | 30 |
| plaque.text | za 25 let dela v obrti, Obrtno-podjetniška zbornica Slovenije | 90 |
| brands.title | Delamo s stroji in sredstvi proizvajalcev, kot so | 80 |
| brands.items | Tennant · Taski · Ghibli · Kunzle&Tasin · Nilfisk-Advance · Filmop · Ettore · Vileda · Buzil-Werk · Diversey · Ecolab · Kiehl · Akemi (list, 13 × `text` max 30) | 30 |
(`p2` statement "domačo lastništvo" comes from the registry class "nacionalne zasebne družbe" and the OOZ NM profile; flagged "to confirm" in HANDOFF.)

### 5.11 Zaposlitev (`zaposlitev`, `id="zaposlitev"`) — paper
Purpose: a real, short careers block from the company's published ad. Layout: left title + text; right two role rows (hairline, arrow) and two buttons (call, write).
| key | text | max |
|---|---|---|
| eyebrow | Zaposlitev | 40 |
| title | Iščemo čistilce in čistilke | 60 |
| text | Zaposlimo več čistilcev objektov za delo na terenu in več čistilk za popoldansko čiščenje poslovnih prostorov. Za več informacij pokličite kadrovsko službo ali nam pišite. | 260 |
| roles[0].name | Čistilec objektov | 40 |
| roles[0].text | delo na terenu | 60 |
| roles[1].name | Čistilka | 40 |
| roles[1].text | popoldansko čiščenje poslovnih prostorov | 60 |
| phoneDisplay | 07 39 33 111 | 24 |
| phoneTel | +38673933111 | 20 |
| callLabel | Pokličite kadrovsko službo | 40 |
| writeLabel | Pišite nam | 30 |
`writeLabel` → `mailto:{contact.email}?subject={jobs.mailSubject}` (`Zaposlitev`, max 60). Published HR e-mail `sabina@commex.si` stays out of the page; open question.

### 5.12 Kontakt (`kontakt`, `id="kontakt"`) — hi-vis yellow (left) / white (right) split, full-bleed
Purpose: the conversion. Left (yellow, `--ink` text): eyebrow, H2, lead, the two phone numbers as huge Archivo numerals (links), address, e-mail, map link. Right (white): the mock **MailtoForm** (client component): name*, company, phone, e-mail, service (select), message*; submit builds `mailto:{email}?subject=…&body=…` (labels + values) and sets `window.location.href`; inline Slovenian validation with `aria-live="polite"` errors; `autocomplete` attributes; never fetch/post. Under the button the hint line. Mobile: stacked, yellow first.
| key | text | max |
|---|---|---|
| eyebrow | Kontakt | 40 |
| title | Povprašajte nas | 60 |
| lead | Opišite prostor in kaj potrebujete. Odgovorimo vam po telefonu ali e-pošti. | 200 |
| contactForm.nameLabel | Ime in priimek | 40 |
| contactForm.companyLabel | Podjetje ali ustanova | 40 |
| contactForm.phoneLabel | Telefon | 30 |
| contactForm.emailLabel | E-pošta | 30 |
| contactForm.serviceLabel | Kaj potrebujete | 40 |
| contactForm.services[0] | Čiščenje prostorov | 40 |
| contactForm.services[1] | Tla in kamen | 40 |
| contactForm.services[2] | Višinska dela | 40 |
| contactForm.services[3] | Oprema in svetovanje | 40 |
| contactForm.services[4] | Drugo | 40 |
| contactForm.messageLabel | Sporočilo | 40 |
| contactForm.required | obvezno polje | 20 |
| contactForm.submit | Pripravi e-pošto | 30 |
| contactForm.hint | Obrazec odpre vaš e-poštni program z izpolnjenim sporočilom. Podatkov ne pošiljamo nikamor. | 160 |
| contactForm.errorName | Vpišite ime in priimek. | 60 |
| contactForm.errorMessage | Vpišite sporočilo. | 60 |
| contactForm.errorContact | Vpišite telefon ali e-pošto, da vas lahko pokličemo. | 90 |
| contactForm.mailSubject | Povpraševanje s spletne strani | 60 |
| contactForm.mailSubjectEquipment | Povpraševanje: oprema | 60 |

### 5.13 Footer (`footer`) — navy
Layout: 4 columns ≥ 900 px: (1) logo PNG ≤ 71 px + wordmark + tagline; (2) "Na strani" anchor list (incl. Zaposlitev); (3) "Stik" (address, phones, e-mail); (4) "Podjetje" (legal name, matična, davčna, ID za DDV). Bottom rule row: `© {year} Commex Service Group` (year from `new Date().getFullYear()` rendered as `{year}`; the word part from content) + "Na vrh" link. **No legal/privacy/cookie links, no staff-webmail link.** `NextSteps` follows the footer (platform block).
| key | text | max |
|---|---|---|
| tagline | Čistilni servis iz Novega mesta: čiščenje prostorov, tla in kamen, višinska dela, oprema. | 140 |
| navTitle | Na strani | 24 |
| contactTitle | Stik | 24 |
| companyTitle | Podjetje | 24 |
| regLabel | Matična številka | 30 |
| regValue | 1550535 | 20 |
| taxLabel | Davčna številka | 30 |
| taxValue | 81702256 | 20 |
| vatLabel | ID za DDV | 30 |
| vatValue | SI81702256 | 20 |
| rights | Commex Service Group | 40 |
| top | Na vrh | 20 |
| jobsLink | Zaposlitev | 24 |

### 5.14 404 (`notFound`)
| key | text | max |
|---|---|---|
| title | Te strani nismo našli | 70 |
| text | Povezava ne vodi nikamor. Vrnite se na začetek ali nas pokličite. | 160 |
| home | Na začetno stran | 30 |

---

## 6. Technical spec & platform constraints

**Stack:** Next.js 16 App Router, React 19, TypeScript strict, **no `any`** (comment why if unavoidable), real error handling, no empty `catch`. Package `@spletne-site/commex` at `sites/commex` (workspace `sites/*`).

**Scaffold (no ADMIN_URL available → do it by hand, do not run `spletne new-site`):**
1. `cd "/media/haz/New Volume/Work/boutique/worktrees/commex"` (research files already live in `sites/commex/`; do not delete them).
2. `cp -rn templates/scaffold/. sites/commex/` ; in `sites/commex/package.json` replace `__SLUG__` with `commex` (name `@spletne-site/commex`).
3. Create `sites/commex/.env.local` (git-ignored): `SITE_SLUG=commex`, `SITE_SESSION_SECRET=$(openssl rand -hex 32)`, `SITE_API_TOKEN=$(openssl rand -hex 24)`, `SITE_REVALIDATE_TOKEN=$(openssl rand -hex 24)`, `CONTROL_PLANE_URL=https://app.spletne.com`, `SITE_DEV_BYPASS=1`. Keep `.env.example` from the scaffold (set `SITE_SLUG=commex`). Never print the secrets.
4. `pnpm install` at the repo root (updates `pnpm-lock.yaml`; commit it with the site).
5. Dev: `cd sites/commex && pnpm dev -p 3203` (**never 3100/3101**; do not use `pkill -f`).

**Never edit:** `src/proxy.ts`, `src/app/gate/`, `src/app/api/revalidate/`, `src/lib/env.ts`, `src/lib/content.ts`, `src/app/next-steps/`, `src/lib/next-steps.ts`. Root layout keeps `export const dynamic = "force-dynamic"` and renders `<NextSteps options={nextStepsOptions} submit={submitRequest} />` **last, under the footer**. Mirror `sites/klingroup/src/app/layout.tsx` (skip link → Header → `<main id="main">` → Footer → NextSteps → RevealObserver; `generateMetadata` reads `t.meta`; `robots: { index: false, follow: false, nocache: true }`). Do not add a sitemap.

**Content system:** ALL visible text (headings, paragraphs, buttons, nav, footer, form labels/options/errors/hints, `alt`, `aria-label`, `title`, `placeholder`, meta) lives in `src/content.ts`, split into `src/content/*.ts` and assembled like `sites/klingroup/src/content.ts`: `core.ts` (meta, brand, nav, contact, footer, notFound), `hero.ts` (hero, proof), `areas.ts`, `prostori.ts`, `tla.ts`, `doseg.ts`, `oprema.ts`, `reference.ts`, `podjetje.ts`, `zaposlitev.ts`, `kontakt.ts` (contact section + contactForm). Use helpers from `@spletne/content` (`text`, `title`, `image`, `list`, `section`, `defineContent`). Field **labels are English** (admin is English-only), defaults are the Slovenian copy of §5 and respect each `max`. `list(label, text(...), max)` for string lists; `list(label, section(...), max)` for object lists (give items a stable visible key — name — for React keys). Images: content holds only `alt` (and caption) strings; the pixels are imported statically from `src/assets` (use `image()` only where the partner must swap by URL — not needed here).
- **Lint rule:** no string literals with letters in JSX text, `alt`, `title`, `aria-label`, `placeholder`, `label` attributes or `{"string"}` expressions. Allowed: punctuation/symbols (`→ · / © – —`), numbers rendered as `{n}`. Units (`m`), day/ordinal words, "Sl.", "od/do" come from content. Interpolation is done with several content fields and JSX expressions (`{value}{unit}`), never template strings containing words.
- Non-copy data in code (heights `src/data/doseg.ts`, anchor hrefs, timeline maths) is fine; names of clients are content lists (partner-editable).
- Types: `export type Content = (typeof content)["defaults"]` in `src/lib/types.ts` like klingroup.

**Structure:**
```
src/app/{layout.tsx,page.tsx,not-found.tsx,icon.png}
src/components/{Header,MobileMenu,Logo,SectionHead,DimLine,Button,Plate,HeroPlate,ProofStrip,AreasIndex,Rhythm,Checklist,FloorEntries,Doseg,DosegGauge,Equipment,RefCurrent,RefTimeline,FacadeList,Podjetje,Jobs,ContactSplit,MailtoForm,Footer,RevealObserver,Title}.tsx
src/content/*.ts  src/content.ts  src/lib/{content,env,next-steps,types,fonts,mail}.ts
src/data/doseg.ts   src/styles/{tokens.css,globals.css}   src/fonts/*.woff2   src/assets/*
```
`page.tsx` is an async server component: `const t = await getContent();` composes sections in the order of §5. Client components only where needed: `Header`+`MobileMenu` (scroll-spy, menu), `Doseg` (observer), `RefTimeline` (optional hover), `MailtoForm`, `RevealObserver`.

**Other platform rules:** images imported from `src/assets/` (hashed under `/_next/static`) and rendered with `next/image` (`sizes` ≤ 560px except hero; `quality={80}`; `placeholder="blur"` from static import; hero `priority`, the rest lazy); never hot-link; no `public/` assets for client images. Fonts via `next/font/local` from `src/fonts`. **No analytics, trackers, third-party scripts, CDN fonts, iframes (no Google map embed — a plain `mapUrl` link is fine).** `noindex` stays. **No legal text or links.** Forms never post: `mailto:`/`tel:` only. `<html lang="sl">`. Favicon: copy `research/assets/logo/commex-smiley-142.png` to `src/app/icon.png`. Keep the footer. Responsive from 360 px, one `h1`, visible focus (3 px `--blue` outline, offset 2; on dark `--hivis`), AA contrast, no layout shift (explicit `width`/`height` or aspect-ratio on every image/plate; reserve gauge height), reduced motion respected. Add `scroll-padding-top: calc(var(--header-h) + 1.5rem)` and `scroll-behavior: smooth` (disabled under reduced motion).

**Checks (all must pass, report real output):** `pnpm --filter @spletne/cli spletne lint commex` → `cd sites/commex && pnpm typecheck && pnpm build`. `sync-schema` needs the admin (not available): skip and note in HANDOFF.md. Run `pnpm dev -p 3203` and review with Playwright (chromium exists: `/media/haz/New Volume/Work/boutique/platform/node_modules/playwright-core`; use it only to take screenshots at 360/390/768/1024/1280/1536/1920 — do not run anything from the `platform` dir other than importing playwright).

---

## 7. Asset plan (copy from `sites/commex/research/assets/` into `sites/commex/src/assets/`, keep names or shorten)

| Slot | File | Treatment |
|---|---|---|
| Logo (header/footer, ≤ 71 px) | `logo/commex-smiley-142.png` | `next/image` width/height 71, `unoptimized` not needed; never enlarge |
| Favicon | same file | `src/app/icon.png` |
| OZS plaque (optional) | `logo/ozs-plaketa-logo-181x74.jpg` | ≤ 120 px wide on white tile |
| Hero plate (Sl. 01) | `photos/visina-dvizna-ploscad-fasada-1180.jpg` | aspect 4/5 crop, `object-position: 85% 20%`, `priority` |
| Tla plates (Sl. 02, 03, 04…) | `photos/tla-poliran-granit-avla-800.jpg`, `photos/tla-brusenje-marmorja-800.jpg`, `photos/tla-marmor-stopnisce-stroj-800.jpg` | 3:2, max 560 px display |
| Doseg step 12 m | `photos/visina-prej-potem-fasada-604.jpg` (baked "Prej/Potem" labels: do not overlay text) and/or `photos/visina-crna-fasada-teleskop-579.jpg` | max 560 px |
| Doseg step 15 m | `photos/visina-delavec-na-ploscadi-960.jpg` | ultrawide strip 960×346 max |
| Doseg roof step | `photos/streha-cistilec-kritina-800.jpg` | 3:2 |
| Spare | `photos/okna-drog-stekleni-fasada-800.jpg`, `photos/tla-ekipa-teraco-800.jpg` (faces: only with consent), `photos/streha-membrana-pred-po-800.jpg` | optional |
| Art-directed SVG/CSS | hero ruler, Doseg gauge + silhouettes, rhythm week strips, reference timeline, mat pattern (oprema), dimension lines | built in code from data, no files |
Plate numbering "Sl. 01…" is by DOM order via CSS counter or index; the "Sl." word comes from content (`hero.plateLabel`). Skipped on purpose: all stock images (see ASSETS.md). `research/assets/docs/*.pdf` stay in research only (not shipped).

---

## 8. Build process (in order) + QA

1. **Read** this brief, RESEARCH.md, ASSETS.md; open `sites/klingroup/src` (layout, Header, RevealObserver, fonts.ts, content split) and `sites/v-servis/src` as structure references only — **do not copy their look** (Commex must not resemble them: no forest green/paper, no cobalt/paper).
2. **Scaffold** (§6), fonts download, tokens, `globals.css`, `fonts.ts`, `content/*.ts` with all §5 defaults, `layout.tsx`, `Header/Footer` stubs. Commit: `feat(commex): scaffold, tokens and content`.
3. **Design system**: `Button`, `DimLine/SectionHead`, `Plate`, `Title`, `Logo`, reveal utility, a hidden dev style tile (not shipped) to eyeball tokens. Commit: `feat(commex): design system`.
4. **Sections** in page order: Hero+ruler → Proof → Areas → Prostori (Rhythm) → Tla → **Doseg** (build the gauge first, then steps) → Oprema → Reference (timeline last) → Podjetje → Zaposlitev → Kontakt+MailtoForm → Footer → 404. Commit per 2–3 sections: `feat(commex): hero, proof and areas` … `feat(commex): doseg gauge`, etc.
5. **Polish**: focus states, hover, empty-list behaviour (hide `brands`, `logo` slots), mobile menu focus trap, scroll-spy, reduced motion, print-safe contact block, favicon. Commit: `feat(commex): polish and a11y`.
6. **QA** (report evidence):
   - `pnpm --filter @spletne/cli spletne lint commex`; `pnpm typecheck`; `pnpm build` — all pass.
   - Screenshots at 360, 390, 768, 1024, 1280, 1536, 1920: no horizontal scroll, no overlap of gauge and steps, headings never clipped (condensed type check on "Povprašajte nas", "Do 40 m").
   - Keyboard-only walkthrough (skip link, menu, form, anchors); visible focus everywhere; screen-reader sanity of the timeline (each row reads name + years) and Doseg (steps read as ordered list; gauge ignored).
   - `prefers-reduced-motion: reduce` emulation: nothing hidden, no transitions; JS disabled: all text visible.
   - Contrast: spot-check pairs from §4.3 (ink/paper, blue/white, ink/hivis, red/white, on-dark/ink, on-dark-2/ink).
   - **Grep source and built HTML** (must return nothing): `lorem|TODO|FIXME|placeholder|xxx|href="#"|about:blank|Čistini|izdelelek|Heildeberg|labaratorij|comex\.si|harashop|sabina@|vrhunsk|inovativn|100 ?%|ISO ?9|certificir|zadovoljnih strank`.
   - Every number on the page traces to §2/§5 (40 m, 15 m, 12 m, 5 m, 400 m², 4 workers, 1992, 25 let, 1994–2025). No headcount, no revenue, no director.
   - Verify phone/e-mail/address/matična/davčna against §2.1; verify `mailto:` and `tel:` links; verify no network calls to third parties in the browser network log (only own origin + control plane).
   - Proofread all Slovenian (diacritics, formal "vi", unit spacing `12 m`, `400 m²` with non-breaking space).
   - Check the page without the optional data: remove `brands`, plaque image, a photo → layout still finished.
7. **Handoff**: write `sites/commex/HANDOFF.md` (§9), commit it with `git add -f`. Commit: `docs(commex): handoff`. Do not push.

---

## 9. HANDOFF.md template (fill with real results)

```
# HANDOFF — commex preview
## Status
Built from MASTER-PROMPT.md. Checks run (paste real output): spletne lint, typecheck, build; dev port 3203; screenshots taken at [widths].
## What is on the page
Sections in order, signature "Višinomer" (Doseg), reference timeline, mock mailto form.
## Open questions for the client
1. Which is the "other business"? We assumed "Trgovina in zastopstvo" (legal name says "storitve in trgovina"; the 2015 site had that nav item). Product range, brands/zastopstva, webshop wanted? → a separate Commex Oprema site. Or is it a height-works brand?
2. Headcount to show (registry 20–49; partner note says 43) and OK to show it? Revenue is never shown.
3. "Od leta 1992" (own site) vs registry entry 18.09.2000 vs "30 let" — confirm wording.
4. Who is the director/legal representative to name (representative changed 04/2025)? Photo/quote if wanted.
5. Photos: who owns the photos on the current site (we used 9 work photos at ≤ 1180 px)? Please send originals: crew at the lift, façade before/after, machines, vehicles, team portrait (with consent), product shelf, logo as vector.
6. References: confirm permission to publish ~37 past clients with years; does "2025" mean ongoing? "Heildeberg Novo mesto" (unclear name, dropped); MPRS-ZPKZ listed twice (1999–2006 vs 1998–2003).
7. Prices: undated informational price list exists (cenik.pdf). Publish? If yes, give current date/prices.
8. Capability claims to reconfirm: 400 m²/h with 4 workers, two mobile osmosis units (4 m³/h), HIAB to 40 m (own or hired lifts? the price list shows lift rental), 15 m interior platforms.
9. Certificates (ISO 9001/14001, safety training for work at height, insurance)? None shown on the page.
10. Opening hours (najdi.si says Mon–Fri 08–16), HR contact e-mail (current site: sabina@commex.si), social profiles.
11. "Domače lastništvo" wording on the Podjetje block (derived from registry class + OOZ NM profile).
12. Weekly cleaning day, minimum contract, area covered beyond Dolenjska — not stated, not shown.
13. Visokotlačno parno čiščenje (300 bar/150 °C) and other services from 2010–2015 news: still offered? Not on the page.
## Flags
- Current site defects (see RESEARCH.md §2) incl. hreflang to foreign comex.si, tel:// format, generic <title>.
- Production note: a one-page site loses keyword depth that the old multi-page site had ("čistilni servis Novo mesto", "čiščenje na višini", "pranje fasad"). Recommend sub-pages or the micro-site before launch; keep a redirect map.
- Logo is a 142 px raster; request the vector.
- Third-party names (references, equipment makers, OZS logo) shown as text/small mark by the client themselves; confirm.
- No legal pages/links by platform rule. sync-schema not run (no admin access).
## Next sites
1. Commex Oprema (trade/B2B catalogue + enquiry). 2. Optional "Višinska čiščenja" micro-site.
```
