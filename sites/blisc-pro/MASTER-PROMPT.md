# MASTER PROMPT: Blišč Pro single-page preview site (slug `blisc-pro`)

You are a senior design-engineer building a **single-page preview website** for a Slovenian cleaning company, as a free sales sample by the web agency Spletne.com. The partner will show it to the owner. It must look finished, distinctive and honest, and it must be strong enough that the owner wants to buy it on sight. Read this whole brief, then `RESEARCH.md` and `research/assets/ASSETS.md` in this folder, before writing code. You execute without asking questions. Where this brief leaves a detail open, decide and record the decision in `HANDOFF.md`.

---

## 0. Ground rules (read first)

1. **Truth over polish.** Everything stated about the client comes from Section 2 (each fact has a source). If a fact is missing, do NOT invent it. No made-up statistics, founding year, certifications, awards, team members, testimonials, prices, response-time promises, client names or opening hours. Where the site needs something we lack, the component renders gracefully without it (slots stay empty and hidden) and the gap goes into `HANDOFF.md` under "Open questions for the client".
2. **The "od leta 2008" rule.** The business register shows the sole proprietorship entered on 3 Mar 2008, but the business itself publishes no founding date and the partner's note calls the company "newly established" in the same breath. The site must NOT claim "od leta 2008" by default. Build the slot `brand.since` (default empty, so nothing renders). The ready text to paste in once the client confirms is `Čistimo od leta 2008.` Mark it "pending confirmation" in `HANDOFF.md`.
3. **Do not reuse the client's old copy verbatim.** It is keyword-stuffed and contains Slovenian errors and puffery ("eden vodilnih čistilnih servisov na področju celotne Slovenije", "mnogo zadovoljnih poslovnih partnerjev"). Use only the final copy in Section 5.
4. **No AI imagery, no stock people, no stock bottles, mops or gloves.** The client's current site uses AI renders; our answer is a branded, art-directed vector system (Section 4.5).
5. **Slovenian is the only language.** Formal "vi", sober, warm, no English calques, full diacritics (č š ž). `<html lang="sl">`.
6. **No placeholders ship.** No lorem ipsum, no `href="#"`, no dead buttons, no filenames as alt text, no "TODO". Every link goes somewhere real (`#section`, `tel:`, `mailto:`, the Facebook URL in 2.2).
7. **No legal text and no legal links** (terms, privacy, cookies). Platform rule: it would be AI-written text under the client's name.
8. **The preview collects no data.** The inquiry builder (5.6) only composes a `mailto:` link in the visitor's own e-mail program. Nothing is posted, stored or logged.
9. **Every client's site must look genuinely different.** The agency has built other cleaning-company previews. You must NOT reuse: Fraunces, Newsreader, Instrument Sans or Hanken Grotesk; a serif editorial look; sage or cobalt palettes; the "wipe the glass" interaction; the Slovenia reference map. Section 4 defines this site's own identity. Follow it; do not drift to a generic cleaning template.

---

## 1. Project goal, audience, conversion

**Goal.** Give Čistilni servis Blišč Pro a credible, memorable web presence to replace the thin AI-image one-pager at blisc1.si. The site has one job: **make a business or a household pick up the phone, or send a well-formed inquiry.**

**Primary conversion:** tap-to-call `041 205 696` (always visible in the header; bottom bar on phones).
**Secondary:** "Pripravi e-pošto" in the inquiry builder (a `mailto:` pre-filled with the visitor's choices).
**Tertiary:** the Facebook page link in the footer/contact.

**Audience (from the evidence, RESEARCH.md section 3):**
1. **Businesses and institutions** (lead audience): offices, meeting rooms, tea kitchens, shops, restaurants/bars, public offices, schools, kindergartens, warehouses. They care about fixed terms, discretion, and cover when staff are absent.
2. **Households and apartment buildings**: dwellings, houses, shared areas of multi-apartment buildings. Equal-weight second path; never hidden.
3. **One-off projects**: post-construction, new builds, moves, floods/fire; high-trust and urgent.

**Feeling to create:** a small, careful team that turns a surface to a shine without fuss. Polished, precise, calm. Not a mass-market "spotless!" page.

---

## 2. Client facts (source of truth)

Research date 2 Dec 2026. If a live source disagrees when you re-check, the live source wins; log the difference in `HANDOFF.md`.

### 2.1 Company (VERIFIED)
- **Brand:** Blišč Pro (previously "Blišč1"; renamed with a new logo in Sept 2026). Tagline in the logo: "Čistilni servis".
- **Registered name (PRS long name):** Čistilni servis Blišč Pro, Irenca De Gaia s.p. Short name: Irenca De Gaia s.p. Sole proprietor (samostojni podjetnik posameznik), micro unit. Source: https://www.bizi.si/IRENCA-DE-GAIA-S-P/maticno-podjetje/ (AJPES data).
- **Owner by name/role:** Irenca De Gaia, the registered sole proprietor. Mention her only as the business does: as the person who runs the business, never with a photo, quote or private detail.
- **Register entry date:** 3 Mar 2008 (not shown on the site by default, see rule 0.2).
- **Size:** registry band "5 do 9 zaposlenih". The partner says six (UNVERIFIED). Use "majhna ekipa"; never print a number unless the optional slot `about.teamLine` is filled after confirmation.
- **Activities (registry):** general cleaning of buildings; other cleaning of buildings, industrial equipment; other cleaning; grounds maintenance; personal services at home. Use the first two as the basis of the copy. Do not advertise grounds maintenance (the business itself does not).
- **Revenue:** the partner says about 300 k€ in 2025 (UNVERIFIED). Never publish it.

### 2.2 Contact (VERIFIED as published)
- **Phone:** 041 205 696 (`tel:+38641205696`). On Bizi, on the live site and on the 2022 site.
- **E-mail:** blisc1@gmail.com. Published on Bizi; not on the live site. Use it for `mailto:` and show it, but flag in `HANDOFF.md` for the client to confirm.
- **Address:** Šinkov Turn 35C, 1217 Vodice (register change dated 1 Sep 2026). Earlier address Ulica Željka Tonija 18, Ljubljana-Šmartno (2022 site). Show the Vodice address; flag it.
- **Facebook:** https://www.facebook.com/profile.php?id=61559038740882 (page "Čistilni servis Blišč Pro | Vodice"). Linked from blisc1.si.
- **Hours:** none published today (the 2022 site said "INFO NONSTOP"; do not use). Show no hours.
- No VAT/registration numbers on the page.

### 2.3 Services (VERIFIED, the client's own site)
- **Poslovni prostori**: regular cleaning of offices, meeting rooms, tea kitchens and other workspaces; shops, restaurants/bars, public offices, schools, kindergartens (2022 page); terms by agreement; adaptation to extraordinary needs; **substitute cleaning during holidays, sick leave or other extraordinary events**.
- **Stanovanjski objekti**: dwellings, houses, **shared areas of multi-apartment buildings**; terms by agreement.
- **Generalna čiščenja**: one-off general cleaning of business or residential premises; one-off, yearly or half-yearly window/glass cleaning; floor scrubbing; deep cleaning of floor coverings; cleaning on or after moving; after construction work or adaptations; new builds; after natural disasters (flood, fire). Work at height and in hard-to-reach places; **window cleaning with a lifting basket is optional**; cleaning with cleaning machines; "ekološko čiščenje" is offered.
- **Stated values (their words):** discretion, own initiative, high degree of personal responsibility; quick resolution of arising situations; friendly and professional communication; tidiness; "a cleaning service that adapts to you, not the other way round"; relationship based on trust and good cooperation.
- **Service area:** the old site says "celotna Slovenija" (client claim; UNVERIFIED in practice; used only in FAQ, flagged).
- **Inquiry logic (2022 forms):** see RESEARCH.md section 2.2; it drives the inquiry builder in 5.6.

### 2.4 What we do NOT have (never fabricate)
Founding year (see rule 0.2), exact team size, revenue, certifications, ISO/insurance statements, awards, reviews/ratings, testimonials, named clients or logos, case studies, prices or price ranges, opening hours, response times ("v 24 urah" etc.), service-area list, photos of any real work, photos of people, vehicle/equipment lists, a vector logo, a "free site visit" (not offered anywhere in the sources).

### 2.5 Defects of the current site that this one must visibly fix
AI hero imagery · keyword stuffing · typos · giant orange phone number · floating call button · no e-mail/address · no process · no FAQ · inquiry forms needing JavaScript · a cookie banner · puffery.

---

## 3. Reference sites: what to take, what to avoid

Notes are in RESEARCH.md section 4. In brief:

| Site | Take | Avoid |
|---|---|---|
| divaplus.si | One huge H1 with a single coloured word; the logo's shape blown up as an outline ornament; a phone pill in the nav | Superlatives, "500+" counters, a cookie card over the hero |
| toppartner.si | A four-step process in plain words; an "upravniki" path; a statement that quality beats the lowest price (we do not make that claim; we copy the clarity) | Mascot, emoji bullets, 13-item nav |
| luxecleaning.ca | One unmissable primary action; banded commercial / home / post-construction sections | Wide-spaced all-caps everywhere; a white box over a photo |
| ivyglove.com | A single deliberate brand colour that works as identity; a consultation-first flow | Four equal service cards as the idea |
| myclean.com | Capture size and frequency up front (our inquiry builder) | Review badges we cannot supply |
| blisc1.si (client today) | Phone-first intent | Everything visual: AI hero, teal, glass cards, huge phone number, prose |

**Net direction:** a dark, lacquered, quiet page with orange glints, built from the logo's roof and sparkle. Rich in typography, poor in stock.

---

## 4. Creative direction

### 4.1 Concept: "Lakiran sijaj" (lacquered shine)
**Blišč = shine. Shine is not a colour; it is a reflection that appears on a surface somebody has cared for.** So the page is a deep navy lacquer surface (the logo's navy) and light moves across it. Orange appears only as a glint: a sparkle, a sweep, a thin line. Everything else is calm. The **roof** from the logo is the recurring shape (the object of care), and the **four-point sparkle** is the recurring event (the result of care).

Big idea in one line: *"Pod vsako streho sijaj, a ne povsod hkrati."* (internal, not a headline). The hero wordmark is a tone-on-tone engraved "BLIŠČ"; as the pointer (or scroll, or time) moves, a light band sweeps across the letters and they flash from dark to bright, then settle back. That is the signature (4.8).

Design rationale to note in HANDOFF (not shown as copy): Š and Č in BLIŠČ carry carons, small "v" accents often called "strešica" (little roof). The roof sits on the letter.

### 4.2 Mood
Polished, precise, quiet, a little theatrical in the hero and plain everywhere else. Think a lacquered black piano or a well-kept car in garage light, then a clean paper page where you read and decide. Contrast of two worlds: **lacquer bands** (hero, "Podjetje", contact/footer) and **paper bands** (the working sections).

### 4.3 Palette: tokens (max four hues: navy, orange, warm paper, cool mist)
Derived from the logo (sampled: navy `#1D2234`, orange `#F99F16`, grey `#CCCCCC`). Contrast ratios are measured; use them as written.

```css
:root {
  /* Navy lacquer (logo navy = --navy-900) */
  --navy-950: #12162A;
  --navy-900: #1D2234;
  --navy-800: #262D47;
  --navy-700: #343D5E;   /* hairlines and tone-on-tone letterforms on navy */

  /* Orange: the glint. Fill and large display only on paper; text on navy */
  --orange-500: #F99F16;  /* logo orange. 7.51:1 on navy-900, 8.52:1 on navy-950. 1.9:1 on paper: never text on paper */
  --orange-300: #FFD27D;  /* highlight tip of a glint */
  --orange-text: #8F4E00; /* orange for text/links on paper: 5.82:1 on paper, 5.28:1 on paper-2 */

  /* Warm paper */
  --paper: #F7F3EA;
  --paper-2: #EEE8DA;

  /* Cool mist (form surface, quiet rules) */
  --mist: #E3E8F0;
  --mist-2: #CBD3E0;      /* decoration and hairlines only (never text) */

  /* Text */
  --ink: var(--navy-900);          /* 14.25:1 on paper, 12.92 on paper-2, 12.83 on mist */
  --ink-soft: #4A5068;             /* 7.19:1 on paper, 6.52 on paper-2, 6.47 on mist */
  --on-navy: #F7F3EA;              /* 14.25:1 on navy-900 */
  --on-navy-soft: #B9C0D4;         /* 8.68:1 on navy-900, 9.84 on navy-950, 7.46 on navy-800 */

  --rule: rgb(29 34 52 / 0.16);          /* hairline on paper */
  --rule-on-navy: rgb(255 255 255 / 0.14);

  --focus-on-paper: var(--navy-900);     /* 3px outline, offset 3px */
  --focus-on-navy: var(--orange-500);

  /* Type */
  --ff-display: var(--ff-display-latin), var(--ff-display-ext), system-ui, sans-serif;
  --ff-text: var(--ff-text-latin), var(--ff-text-ext), system-ui, sans-serif;

  --fs-wordmark: clamp(6.5rem, 27vw, 25rem);
  --fs-h1: clamp(2.5rem, 1.55rem + 4.3vw, 5.25rem);
  --fs-h2: clamp(2rem, 1.4rem + 2.6vw, 3.75rem);
  --fs-h3: clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem);
  --fs-lead: clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem);
  --fs-body: 1.0625rem;
  --fs-small: 0.9375rem;
  --fs-eyebrow: 0.8125rem;

  /* Space (4px base) */
  --s-1: 0.25rem; --s-2: 0.5rem; --s-3: 0.75rem; --s-4: 1rem; --s-5: 1.5rem;
  --s-6: 2rem; --s-7: 3rem; --s-8: 4.5rem; --s-9: 8rem;
  --section-y: clamp(4.5rem, 10vw, 10rem);
  --gutter: clamp(1rem, 2.2vw, 2rem);
  --page-x: clamp(1.25rem, 5vw, 4rem);
  --container: 77.5rem; /* 1240px */

  /* Radii: deliberately different per role */
  --r-sm: 4px;      /* tags, focus corners */
  --r-ctrl: 10px;   /* inputs, selects */
  --r-pill: 999px;  /* buttons, chips */
  --r-panel: 28px;  /* lacquer panels */

  /* Elevation: the only shadow is "lacquer": a glossy top edge and a deep soft base */
  --lacquer-edge: inset 0 1px 0 rgb(255 255 255 / 0.16), inset 0 -1px 0 rgb(0 0 0 / 0.35);
  --lacquer-drop: 0 36px 70px -36px rgb(18 22 42 / 0.6);

  /* Motion */
  --ease: cubic-bezier(0.2, 0.7, 0.1, 1);
  --t-fast: 180ms; --t-med: 480ms; --t-slow: 900ms; --t-sweep: 1600ms;
}
```

Surface mapping: hero `navy-900` with a static radial vignette (navy-800 top-left to navy-950 bottom-right; no other hue, no purple); "Storitve" paper; "Prostori" paper-2; "Podjetje" navy-900; "Sodelovanje" paper; "Povpraševanje" mist; "Vprašanja" paper; "Kontakt" and footer navy-950.

Orange rules: text on paper uses `--orange-text`; on navy uses `--orange-500`; fills and glints may use `--orange-500` on either; never put orange text on paper.

### 4.4 Typography (two OFL families, self-hosted)
- **Headline and text size cap (platform rule, overrides any larger value in this prompt):** h1 max 64px, h2 max 40px, h3 max 28px at any viewport; lead and body text 16-18px, never above 18px. A hero headline takes at most about 3 lines at 1280px. Fluid `clamp()` values must respect these maxima. No oversized display type, except purely decorative glyphs.
- **Display / headings / wordmark:** **Bricolage Grotesque** (variable, wght 200–800; OFL-1.1). Characterful grotesque with ink traps, close to the logo's heavy sans. Use 760 for h1, 720 for h2, 650 for h3, 800 for wordmark and numerals. Letter-spacing -0.025em at display sizes, -0.01em at h3. No italics (the face has none): `em` inside titles renders **upright, in orange** (`font-style: normal; color: var(--orange-500)` on navy, `var(--orange-text)` on paper).
- **Text:** **Albert Sans** (variable, wght 100–900; OFL-1.1). Calm, legible, with proper Central European glyphs. Body 400/17 px, line-height 1.6; emphasis 600; eyebrows 600 uppercase, letter-spacing 0.18em, `--fs-eyebrow`; buttons 600.
- **Eyebrows are caps; headings are sentence case. No all-caps headlines.** Slovene hyphenation: `hyphens: manual`; long compounds are already short in the copy.
- **Where to get WOFF2:** the npm packages `@fontsource-variable/bricolage-grotesque@5.3.0` and `@fontsource-variable/albert-sans@5.3.0`. Do NOT add them as dependencies. Fetch the tarballs once and copy four files:
  ```bash
  S=/tmp/claude-1000/-media-haz-New-Volume-Work-boutique/c80b53c1-9037-44d4-96e6-0c70c347cf47/scratchpad/blisc-pro/fonts
  mkdir -p $S/dl && cd $S/dl
  for p in bricolage-grotesque albert-sans; do mkdir -p $p; curl -s "https://registry.npmjs.org/@fontsource-variable/$p/-/$p-5.3.0.tgz" | tar -xz -C $p; done
  # copy into sites/blisc-pro/src/fonts/:
  #   bricolage-grotesque/package/files/bricolage-grotesque-latin-wght-normal.woff2
  #   bricolage-grotesque/package/files/bricolage-grotesque-latin-ext-wght-normal.woff2
  #   albert-sans/package/files/albert-sans-latin-wght-normal.woff2
  #   albert-sans/package/files/albert-sans-latin-ext-wght-normal.woff2
  # also copy both packages' LICENSE files next to them (OFL requires it): src/fonts/OFL-bricolage-grotesque.txt, OFL-albert-sans.txt
  ```
  (If the scratch copies are already there, reuse them; they were extracted during research.)
- **Gotcha you must handle:** the Latin file has NO č š ž; Slovenian letters live in the latin-ext file (verified: č š ž Č Š Ž are in the latin-ext file; „ “ ” – € are in the latin file). So each family is loaded twice via `next/font/local` and the CSS stack falls through glyph by glyph, exactly like `sites/klingroup/src/lib/fonts.ts`: four `localFont()` calls, `variable: "--ff-display-latin" | "--ff-display-ext" | "--ff-text-latin" | "--ff-text-ext"`, `weight: "200 800"` (Bricolage) and `"100 900"` (Albert), `display: "swap"`, **`adjustFontFallback: false`** (otherwise a generated Arial fallback sits before the ext family and renders č š ž in Arial) and `preload: true` on all four (č š ž appear above the fold). Apply `fontVariables` on `<html>`. Check in the browser that "Čistilni servis, ki se prilagaja vam" renders č, š, ž in Bricolage/Albert (inspect rendered fonts in devtools or compare against an Arial fallback visually).
- **Scale:** the tokens above. h1 line-height 1.02; h2 1.05; h3 1.2; body 1.6; wordmark 0.8.

### 4.5 Imagery: art-directed vectors, plus a photo shot list for later

**There are no real photos.** The layout is finished with an art system built from two shapes and two lines:

- **Roof** (chevron with a chimney), **Sparkle** (four-point star), **Sheen** (a skewed light band), **Pass** (a long curved stroke like a polisher pass).
- All art is inline SVG or CSS, `aria-hidden="true"`, `focusable="false"`, strokes with `vector-effect: non-scaling-stroke` (1.5px lines, 2.5px for the large roof), orange only for the "cared-for" element, `--on-navy-soft` or `--navy-700` for the rest.

**Sparkle path (use everywhere, scale via `width`):**
```svg
<svg viewBox="-12 -12 24 24"><path d="M0 -11 C0.9 -3.6 3.6 -0.9 11 0 C3.6 0.9 0.9 3.6 0 11 C-0.9 3.6 -3.6 0.9 -11 0 C-3.6 -0.9 -0.9 -3.6 0 -11 Z" fill="currentColor"/></svg>
```

**Hero roof ornament** (large outline behind the headline, right side, cropped by the panel; echoes the logo and Diva+'s idea without copying it):
```svg
<svg viewBox="0 0 600 360" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M20 340 L300 40 L580 340"/>
  <path d="M430 179 V100 H474 V226"/>
</svg>
```
Color `--orange-500` at opacity 0.9; width clamp(22rem, 48vw, 46rem); placed top-right, partly beyond the panel edge. Three sparkles at about (300,120), (150,262) and (522,64) of its viewBox, sized 18 / 12 / 22 px.

**Service art (the six "surface" panels, 400×300 viewBox, drawn once in `src/components/art/*.tsx`):** each is a quiet line drawing on a `--navy-900` lacquer panel, with exactly one orange element and one sparkle.
1. *Poslovni prostori*: top-down office grid; four rows of hairline desk rectangles (r 3), one chair arc; a clean orange rectangle (the cleaned desk) with a sparkle at its corner.
2. *Stanovanjski objekti*: a facade elevation: roofline with chimney, a 3×4 window grid, one lit window filled with orange at 0.9, steps below.
3. *Generalna čiščenja*: six concentric arcs (floor-machine passes) in `--navy-700`, the middle one orange, sparkles at both ends.
4. *Okna in steklene površine*: 3×4 panes; a diagonal reflection band (a parallelogram at 0.10 white) across all panes; a fan-shaped squeegee arc that clears the left half (pane outlines sharper) and a sparkle at the arc's end.
5. *Talne obloge*: herringbone made of 45° short strokes (navy-700); a polished diagonal band across it where strokes switch to orange and a sparkle sits on the band.
6. *Po gradnji, selitvi in nesrečah*: a scaffold crosshatch (thin verticals and diagonals) on the left; the right half clean and empty with one orange sparkle and the roof chevron outlined.

On desktop (≥1024px) the service index has a sticky art panel that swaps between these (5.2); on smaller screens the panel is hidden (no art repeated per row, keeps the page light). Each service in `lib/site.ts` has an optional `photo?: StaticImageData`. If a real photo is later added, the panel shows the photo (with a `Photo` component, `next/image`, focal point per service) instead of the art. Ship with no photos.

**Photo shot list for the client (put into HANDOFF.md; do not build photo slots into `content.ts`):**
1. Windows cleaned from a lifting basket or ladder, shot from the inside and the outside, daylight (16:9 and 4:5).
2. A floor machine on a polished or scrubbed floor, low angle with reflections (3:2).
3. An office after cleaning: desks clear, daylight, nobody in frame (4:3 and 16:9).
4. A stairwell or entrance of a multi-apartment building, cleaned (4:5).
5. Close-up of deep cleaning of a carpet or floor covering with the machine in frame (1:1).
6. Before/after pairs of the same frame (post-construction, a floor) (3:2).
7. The team at work in work clothes, faces only with consent (3:2).
8. The vehicle or equipment, tidy (4:3).
Ask for original RAW/JPEG files at least 2400 px on the long edge.

### 4.6 Logo and wordmark
The client's PNG logo (`research/assets/logo-new-cropped.png`, 758×656, navy lettering) is raster and only works on light backgrounds. Use it **once**, as a "seal" on a paper card in the footer/contact. In the header and on navy use the **SVG lock-up** below (roof + sparkle + "Blišč" + "PRO"). Text inside the SVG comes from content (`brand.name` = "Blišč", `brand.pro` = "PRO"), so the JSX-text lint passes.

```tsx
// src/components/LogoMark.tsx (sketch; text from content, colours via currentColor / CSS vars)
<svg viewBox="0 0 176 44" role="img" aria-label={brand.logoAlt} className="logo">
  {/* roof chevron + chimney, 3.2px round */}
  <path d="M3 27 L20 8 L37 27" fill="none" stroke="var(--orange-500)" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round"/>
  <path d="M28.5 17.4 V10 H33.3 V22.4" fill="none" stroke="var(--orange-500)" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round"/>
  {/* sparkle under the ridge */}
  <g transform="translate(20 20) scale(0.5)" fill="var(--orange-500)"><path d="M0 -11 C0.9 -3.6 3.6 -0.9 11 0 C3.6 0.9 0.9 3.6 0 11 C-0.9 3.6 -3.6 0.9 -11 0 C-3.6 -0.9 -0.9 -3.6 0 -11 Z"/></g>
  <text x="46" y="31" fontFamily="var(--ff-display)" fontWeight="800" fontSize="27" letterSpacing="0.01em" fill="var(--logo-ink)">{brand.name}</text>
  <text x="138" y="19" fontFamily="var(--ff-display)" fontWeight="800" fontSize="11" letterSpacing="0.16em" fill="var(--orange-500)">{brand.pro}</text>
</svg>
```
`--logo-ink` is `--navy-900` on paper and `--on-navy` on navy. Tune the x of "PRO" after rendering so it sits top-right of "Blišč" like the client's logo. Add `viewBox` width tweaks if the final text is wider. The orange "PRO" is part of a logotype (exempt from text-contrast rules); keep it ≥11 px.
**Favicon** `src/app/icon.svg`: navy-900 rounded square (rx 14, 64×64) with the orange roof chevron and one sparkle, no text.

### 4.7 Layout, grid, spacing
- 12-column grid, container `--container` (1240px), page padding `--page-x`, gutter `--gutter`. Deliberate asymmetry: headings span 7–8 columns and sit left, supporting copy sits in columns 8–12. Never centre-align a whole section.
- Hairline rules (`--rule`) instead of boxes. Oversized orange-outline numerals (Bricolage 800, `-webkit-text-stroke: 1.5px`, transparent fill, `aria-hidden`) only in the service index and process steps.
- Rhythm: **lacquer band, paper, paper, lacquer, paper, mist, paper, lacquer**. Section padding `--section-y`. Lacquer panels have `border-radius: var(--r-panel)` only at their bottom corners when they touch the page edge (hero), or all four when inset (the "Podjetje" panel is inset with a `--page-x` margin).
- Header 72px (56px compact). Sticky; transparent over the hero, becoming paper with a hairline after 24px scroll.
- Breakpoints: 360 (single column), 640, 768 (roofline switches from horizontal to vertical), 1024 (service art panel appears, 12-col asymmetry), 1280, 1536+ (container stays 1240; hero wordmark keeps growing to its clamp max).

### 4.8 Signature: "Sijaj" (the sheen across BLIŠČ)
The memorable element is the hero wordmark.

**Structure** (`src/components/HeroSheen.tsx`, client component, wordmark text from `content.brand.wordmark`):
```tsx
<div className="sheen" data-sheen aria-hidden="true">
  <span className="sheen__base">{wordmark}</span>
  <span className="sheen__band"><span className="sheen__lit">{wordmark}</span></span>
</div>
```
- `sheen__base`: Bricolage 800, `--fs-wordmark`, line-height 0.8, letter-spacing -0.03em, colour `--navy-700` on the `--navy-900` hero: a tone-on-tone engraved word. It sits at the bottom of the hero, cropped by the panel edge (`translateY(14%)`), `overflow: hidden` on the panel.
- `sheen__band`: an absolutely-positioned strip, width 22% of the wordmark box, `overflow: hidden`, `transform: translate3d(calc(var(--p) * 1%), 0, 0) skewX(-16deg)`.
- `sheen__lit`: a copy of the wordmark in `--on-navy` (and a very soft `text-shadow` using `--orange-300` at 0.35), width = the wordmark box, counter-transformed `skewX(16deg) translate3d(calc(var(--p) * -0.22%), 0, 0)` so the letters stay put while the band reveals them. Reference recipe; verify visually and, if the maths drifts at some widths, replace with a `mask-image` linear-gradient on `sheen__lit` positioned by `--p`. It is acceptable that this single element animates `mask-position`; everything else on the site stays transform/opacity.
- `--p` is a registered number: `@property --p { syntax: "<number>"; inherits: true; initial-value: 200; }`.

**Behaviour**
1. **On load/first view:** the band sweeps once left to right (`--p` from -120 to 520 over `--t-sweep`, `--ease`), the three hero sparkles pop in (scale 0.4 to 1, rotate 0 to 45°, opacity, 900 ms, staggered 200 ms) and then stay.
2. **Pointer (hover-capable devices):** while the pointer moves inside the hero, the band follows its x position (target `--p` = pointerX ratio mapped from -120 to 520, lerp 0.12 per frame via `requestAnimationFrame`, stop the loop when idle). On leave it eases back to rest at `--p: 200`.
3. **Touch / no hover:** one sweep on view, plus a sweep each time the hero is tapped.
4. **Scroll:** while the hero scrolls out, the band drifts a little (`--p` shifts by scroll progress) so the glint feels attached to the page.
5. **Keyboard/screen reader:** purely decorative (`aria-hidden`); nothing focusable.
6. **`prefers-reduced-motion: reduce`:** no sweep, no pointer tracking, no scroll drift. `--p` fixed at 200, so a soft highlight sits across the middle letters; sparkles are static at full size.
7. **Performance:** only the band's transform changes per frame. Provide `will-change: transform` on `sheen__band` only while the hero is in the viewport (IntersectionObserver) and remove it afterwards.

**Supporting glint system** (use sparingly; they share one `Glint` component):
- An 11 px orange sparkle precedes every section eyebrow (scale/rotate/opacity pop on reveal, once).
- The service index row nearest the viewport centre "wakes": its numeral outline fills with orange for 400 ms and a sparkle travels (translateX) along the row's hairline.
- Words in the "Prostori" wall: on hover/focus-within/tap an orange underline grows (`scaleX` 0 to 1 from the left) and one sparkle lands at its end.
- The roofline (5.5) draws on scroll with a sparkle at the ridge.

### 4.9 Motion language
Fluid, purposeful, no bounce. Reveals: `opacity 0 to 1` and `translateY(16px to 0)` with `--ease`, `--t-med`, staggered 80 ms; the Reveal observer follows `sites/v-servis/src/components/RevealObserver.tsx` (adds `is-in` to `[data-reveal]`; with reduced motion or without IntersectionObserver it adds `is-in` immediately). Transform and opacity only, with the three documented exceptions: the sheen mask (4.8), `stroke-dashoffset` on the roofline (5.5) and the header background change. No scroll-jacking, no parallax stack, no autoplaying looped video. Under `prefers-reduced-motion: reduce` every animation and transition is `none` and the final state is rendered. No layout shift: all art has intrinsic size, fonts use `swap` with size-adjusted fallbacks off (see 4.4) and `min-height` on text blocks that reveal.

### 4.10 Iconography
No icon set. The only symbols are the Roof, the Sparkle, and a thin arrow `→` (a text glyph, symbol-only so it passes the lint) for links. Phone/e-mail/address are set in type with small-caps labels, not pictograms. No emoji anywhere.

### 4.11 Voice
Short declarative sentences; concrete over adjectival; nothing the client cannot stand behind; no superlatives, no "vrhunska kakovost", no "inovativne rešitve". Calm second person plural ("vi"). Verbs of agreement ("določimo skupaj", "po dogovoru") because that is the verified promise.

### 4.12 Components (in `src/components/`, all take content via props)
`Header` (client: sticky, compact on scroll, mobile menu) · `MobileBar` (phone + "Povpraševanje") · `LogoMark` · `Button` (variants `solid`, `ghost`, `onNavy`) · `Eyebrow` (sparkle + caps label) · `Title` (renders `title()` with optional `<em>`, like `sites/v-servis/src/components/Title.tsx`) · `Glint` · `HeroSheen` (client) · `RoofOrnament` · `ServiceIndex` (client: scroll-linked active row + sticky art panel) · `art/*` (six panel SVGs) · `SpaceWall` · `PrinciplesList` (`<dl>`) · `RoofLine` (client: scroll-drawn method) · `InquiryBuilder` (client) · `Faq` (native `<details>`, works without JS) · `ContactBand` · `Footer` · `RevealObserver` (client) · `Photo` (only used if a service has a photo).

### 4.13 Anti-"AI-site" blacklist (check at the end)
No purple or blue gradients; no glassmorphism or blurred blobs; no emoji or stock icon sets; no three-icon-card row as the idea; no "Elevate / Unlock / Seamless / Empower / vrhunska kakovost / inovativne rešitve / eden vodilnih / najboljši / brezhibno"; no fake counters or star ratings; no testimonials; no stock or AI imagery (cleaners with gloves, bottles, buckets, sparkling kitchens); no teal-and-white "clean" look; no giant phone number; no floating round call button; no gradient headline text; no spring/bounce motion; no identical radii and shadows everywhere; no default Tailwind/shadcn look; no centred-everything. Do not copy klingroup or v-servis structures or fonts.

---

## 5. Page spec

Single page: `src/app/page.tsx` renders, in this order, `Hero`, `Services`, `Spaces`, `About`, `Process`, `Inquiry`, `Faq`, `ContactBand`. Header and Footer are in `layout.tsx` (Footer, then `<NextSteps …/>` last). Anchors: `#storitve`, `#prostori`, `#podjetje`, `#sodelovanje`, `#povprasevanje`, `#vprasanja`, `#kontakt`. One `<h1>` (hero). All other headings `h2`; sub-items `h3`. Landmarks: `<header>`, `<main id="main">`, `<nav aria-label>`, `<footer>`. Skip link first.

**Copy rules for the budgets below:** headings ≤ about 80 characters; paragraphs ≤ 220 (long 320); labels ≤ 40; counts are the maximum for `content.ts` `max`. The copy is final; keep exact wording (fix only if a character budget fails).

### 5.0 Chrome (all in `content.nav`, `content.brand`, `content.contact`)

| Key | Slovenian | Notes |
|---|---|---|
| brand.name | Blišč | text in the SVG logo and the sheen wordmark (max 20) |
| brand.pro | PRO | (max 10) |
| brand.logoAlt | Blišč Pro, čistilni servis | alt/aria of the logo (max 80) |
| brand.logoCardAlt | Logotip: Čistilni servis Blišč Pro | alt of the PNG seal (max 80) |
| brand.since | (empty) | optional. Ready text: `Čistimo od leta 2008.` (max 60). Renders only if non-empty. |
| nav.skip | Preskoči na vsebino | |
| nav.main | Glavna navigacija | aria-label |
| nav.menuOpen / menuClose | Odpri meni / Zapri meni | |
| nav.home | Blišč Pro, na začetek | logo link aria-label |
| nav.services | Storitve | link, `#storitve` |
| nav.company | Podjetje | `#podjetje` |
| nav.process | Sodelovanje | `#sodelovanje` |
| nav.faq | Vprašanja | `#vprasanja` |
| nav.contact | Kontakt | `#kontakt` |
| nav.inquiry | Povpraševanje | header/mobile-bar button, `#povprasevanje` |
| nav.callShort | Pokličite | mobile bar label (the number is shown by the button) |
| nav.backToTop | Na vrh | |
| contact.company | Čistilni servis Blišč Pro, Irenca De Gaia s.p. | registry long name |
| contact.street | Šinkov Turn 35C | flag to confirm |
| contact.city | 1217 Vodice | |
| contact.phoneDisplay | 041 205 696 | |
| contact.phoneTel | +38641205696 | digits only |
| contact.email | blisc1@gmail.com | flag to confirm |
| contact.facebookUrl | https://www.facebook.com/profile.php?id=61559038740882 | external link, `rel="noopener noreferrer"`, new tab |
| contact.facebookLabel | Facebook | |
| contact.labels.phone / email / address / social | Telefon / E-pošta / Naslov / Družbena omrežja | small caps labels |
| contact.callButton | Pokličite | with `contact.phoneDisplay` appended in code |

### 5.1 Header
Logo (SVG lock-up) left; nav centre (Storitve · Podjetje · Sodelovanje · Vprašanja · Kontakt) at ≥1024px; right: phone pill `tel:` with the number as text (`solid` button, orange fill, navy text: 7.51:1) and a ghost "Povpraševanje" button at ≥1280px. Transparent over the hero with `onNavy` styling, switching to paper (`--paper`, hairline `--rule`, navy ink) after 24px scroll; height 72 to 56. Below 1024px: logo, phone pill (icon-less, number), and a "Meni" button opening a full-screen lacquer panel (`--navy-950`) with the five anchors in `--fs-h2` plus the phone in `--fs-lead`; `aria-expanded`, Escape closes, focus returns to the button, body scroll locked while open, links close the panel. Below 768px also show `MobileBar` fixed to the bottom: [Pokličite · number] and [Povpraševanje], lacquer background, safe-area padding; add matching bottom padding to the page so the NextSteps block is never hidden.

### 5.2 Section: Hero (`#top`, lacquer navy-900)
**Purpose:** state the one promise, show the identity, give the phone.
**Layout:** panel full width, min-height `min(100svh, 56rem)`. Text block in columns 1–8 (eyebrow, h1, sub, CTAs, optional since line), top-padded below the header. `RoofOrnament` (orange outline) top right with three `Glint`s. `HeroSheen` wordmark across the bottom, cropped. The panel's bottom corners use `--r-panel` with a `--lacquer-edge` highlight line along the top.
**Copy (`content.hero`):**
- eyebrow (≤40): `Čistilni servis · Vodice`
- title (`title()`; ≤80): before `Čistilni servis, ki se prilagaja vam, ` · em `ne obratno.`
- sub (≤220): `Redno in generalno čiščenje poslovnih prostorov, stanovanj in skupnih prostorov stavb. Termine in način dela določimo skupaj z vami.`
- ctaCall (≤30): `Pokličite` (button label becomes "Pokličite 041 205 696"; `tel:`; solid orange)
- ctaInquiry (≤40): `Pošljite povpraševanje` (ghost-on-navy, `#povprasevanje`)
- since line: render `brand.since` as a small `--on-navy-soft` line under the buttons only if non-empty.
- wordmark: reuse `brand.name`.

### 5.3 Section: Storitve (`#storitve`, paper)
**Purpose:** show the breadth, in the client's own taxonomy, without icon cards.
**Layout (≥1024px):** left columns 1–7: the section head then a numbered index of six rows (hairline-separated; each row: oversized orange-outline numeral `01`–`06`, h3 service name, one sentence, a "tags" line in `--ink-soft`). Right columns 8–12: a sticky (top 96px) lacquer art panel (aspect 4:3, `--r-panel`, `--lacquer-edge`) that crossfades (opacity, 300 ms) to the art of the row nearest the viewport centre (IntersectionObserver on rows; no hover dependency; the panel is `aria-hidden`). Mobile: rows only (numeral, name, sentence, tags), no panel. Rows are not links.
**Copy (`content.services`):**
- eyebrow (≤40): `Storitve`
- title (≤80): before `Od pisarn do stopnišč, ` · em `od oken do talnih oblog.`
- intro (≤220): `Ponujamo redno čiščenje, generalna čiščenja in enkratna opravila. Obseg in termine vedno določimo skupaj z vami.`
- items (list, max 6; fields: name ≤40, body ≤220, tags list ≤4 × ≤40):
  1. **Poslovni prostori**: `Redno vzdržujemo pisarne, sejne sobe, čajne kuhinje in druge delovne prostore. Čisto delovno okolje pomeni manj motenj pri delu.` Tags: `Pisarne in sejne sobe` · `Čajne kuhinje in sanitarije` · `Trgovine, lokali, uradi` · `Šole in vrtci`
  2. **Stanovanjski objekti**: `Čistimo stanovanja in hiše ter skupne prostore večstanovanjskih stavb, redno ali po potrebi, v terminih, ki vam ustrezajo.` Tags: `Stanovanja in hiše` · `Skupni prostori stavb` · `Redno ali enkratno`
  3. **Generalna čiščenja**: `Ob rednem čiščenju je vsake toliko treba opraviti tudi temeljitejše. Izvedemo ga enkratno ali kot dodatek k rednemu čiščenju.` Tags: `Poslovni in stanovanjski prostori` · `Enkratno, letno ali polletno`
  4. **Okna in steklene površine**: `Okna in steklene površine čistimo tudi na višini in na težko dostopnih mestih. Po potrebi z dvižno košaro.` Tags: `Enkratno, letno ali polletno` · `Delo na višini` · `Dvižna košara`
  5. **Talne obloge**: `Ribanje tal in globinsko čiščenje talnih oblog, enkratno ali v rednih presledkih. Delo opravimo tudi s čistilnimi stroji.` Tags: `Ribanje tal` · `Globinsko čiščenje talnih oblog` · `Čiščenje s stroji`
  6. **Po gradnji, selitvi in nesrečah**: `Generalno čiščenje po gradbenih delih in adaptacijah, v novogradnjah, ob selitvi ali po naravnih nesrečah, kot sta poplava ali požar.` Tags: `Po gradbenih delih in adaptacijah` · `Novogradnje` · `Ob selitvi ali po njej` · `Po poplavi ali požaru`
- artAlt: none (decorative).

### 5.4 Section: Prostori (`#prostori`, paper-2) and Podjetje (`#podjetje`, lacquer)
**5.4a Prostori: the typographic wall.** **Purpose:** a fast scan of "do you clean where I am?".
**Layout:** head in columns 1–8; below, a `<ul>` of words set in Bricolage 700 at `clamp(2rem, 5.4vw, 4.75rem)`, line-height 1.1, wrapped as running text with a small orange sparkle (CSS `::after`, not text) between words. Words in `--ink`; every word has the grow-underline hover (4.8). On narrow screens the same list at `clamp(1.75rem, 8vw, 2.5rem)`.
**Copy (`content.spaces`):**
- eyebrow: `Prostori`
- title (≤80): before `Čistimo tam, kjer ` · em `delate in živite.`
- words (list, max 20 × ≤30): `Pisarne` · `Sejne sobe` · `Čajne kuhinje` · `Sanitarije` · `Trgovine` · `Gostinski lokali` · `Uradi` · `Šole` · `Vrtci` · `Skladišča` · `Vhodi` · `Skupni prostori` · `Večstanovanjske stavbe` · `Stanovanja` · `Hiše` · `Steklene površine` · `Talne obloge`
- note (≤120): `Prostora ni na seznamu? Pokličite, pa se dogovorimo.`

**5.4b Podjetje: who is behind it (lacquer panel, inset).**
**Layout:** inset navy-900 panel (`--r-panel`, `--lacquer-edge`, `--lacquer-drop`), with the roof chevron outline (navy-700) as a large watermark. Left (cols 1–6): eyebrow, h2, body, owner line, optional since/team lines. Right (cols 7–12): "Kako delamo" definition list (`<dl>`), terms in Bricolage 650 `--fs-h3` in `--on-navy`, definitions in `--on-navy-soft`, separated by `--rule-on-navy` hairlines.
**Copy (`content.about`):**
- eyebrow: `Podjetje`
- title (≤80): before `Majhna ekipa, ` · em `osebna odgovornost.`
- body (≤220): `Ne želimo biti zgolj eden izmed številnih čistilnih servisov. S stranko želimo vzpostaviti odnos, ki temelji na zaupanju in dobrem sodelovanju.`
- owner (≤120): `Podjetje vodi samostojna podjetnica Irenca De Gaia.` (flag in handoff)
- teamLine (≤60, default empty, pending confirmation; ready text: `Smo ekipa šestih ljudi.`): renders only if non-empty.
- principlesHeading (≤40): `Kako delamo`
- principles (list, max 6; term ≤40, text ≤200):
  - `Termini po dogovoru` / `Redno čiščenje poteka v dogovorjenih terminih. Prilagodimo se tudi izrednim potrebam.`
  - `Nadomestno čiščenje` / `Čiščenje prevzamemo tudi v času dopustov, bolniških odsotnosti in drugih izrednih dogodkov.`
  - `Diskretnost` / `Diskretnost, samoiniciativa in visoka stopnja osebne odgovornosti so temeljne lastnosti naše ekipe.`
  - `Hitro reševanje` / `Nepredvidene situacije rešujemo hitro.`
  - `Jasna komunikacija` / `Z vami komuniciramo prijazno in strokovno. Za vprašanja nas pokličite ali pišite.`
  - `Ekološko čiščenje` / `Nudimo tudi ekološko čiščenje.` (flag: confirm what products or standards stand behind this)

### 5.5 Section: Sodelovanje (`#sodelovanje`, paper): the roofline method
**Purpose:** show how to get started, in four plain steps taken from the client's own inquiry flow.
**Layout (≥768px):** the head, then an SVG roofline spanning the container: `viewBox="0 0 1200 220"`, path `M20 200 L600 24 L1180 200` (`pathLength="1"`, 2.5px, `--ink` at 0.18 as the rail and `--orange-500` as the drawn stroke on top). Four nodes (12px circles, navy ring) sit at path distances 0, 1/3, 2/3 and 1: `(20,200)`, `(407,83)`, `(793,83)`, `(1180,200)`; a `Glint` sits on the ridge `(600,24)`. Under each node a step: numeral, h3, text, in a 4-column grid aligned to the nodes. **Behaviour:** the orange stroke draws with scroll (`RoofLine` sets `--draw` from 0 to 1 as the section crosses 75% to 25% of the viewport; stroke-dashoffset = `1 - --draw`); a node and its step take full opacity when `--draw` passes the node's threshold (0, 0.33, 0.66, 1). Reduced motion: fully drawn, all steps visible. **Below 768px:** the roof is hidden; a vertical orange rail runs down the left (the same scroll-draw) with nodes at each step.
**Copy (`content.process`):**
- eyebrow: `Sodelovanje`
- title (≤80): before `Od klica do ` · em `prvega čiščenja.`
- steps (list, exactly 4; title ≤40, body ≤220):
  1. `Povpraševanje` / `Pokličete ali nam pišete: kaj čistite, kje in kako pogosto.`
  2. `Opredelitev prostora` / `Skupaj določimo vrste prostorov in kvadraturo, želena opravila, čas čiščenja in posebnosti, kot so delo na višini, občutljivi materiali ali kodiran vstop.`
  3. `Okvirna cena` / `Na podlagi teh podatkov predlagamo okvirno ceno storitve. Povpraševanje je informativne narave.`
  4. `Čiščenje po dogovoru` / `Čistimo redno, enkratno ali v rednih presledkih, v terminih, ki ste jih dogovorili.`
- ariaLabel (≤80): `Koraki sodelovanja`

### 5.6 Section: Povpraševanje (`#povprasevanje`, mist): the inquiry builder (mock, mailto only)
**Purpose:** give the visitor something to do that reproduces the old site's best function (a structured inquiry) without posting anything.
**Layout:** head in cols 1–6 with intro; the builder on a paper card in cols 6–12 (stacked below on tablet): a lacquer-free, hairline-outlined card, `--r-ctrl` fields, `--r-pill` chips.
**Behaviour (`InquiryBuilder`, client):** state: `kind` ("business" | "home", segmented control, default business; ids in `lib/site.ts`, labels from content), selected tasks (chips are `<input type="checkbox">` styled as pills in a `<fieldset>`; the task list switches with `kind`), specials (checkbox chips), frequency (radio chips), time of day (radio chips), place, area, name+phone, message (≤ 600 chars, truncated in the mail). A single anchor `<a class="btn" href={mailto}>` is recomputed on every change: `mailto:${contact.email}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(body)}` where `body` is built from content strings: greeting, a line per answered question (`label: value`), the message, and the sign-off. Without JavaScript the anchor is a plain `mailto:` with only the subject. A polite `aria-live` line shows the count of selected tasks (template in content with `{n}`, replaced in code). The note under the button says plainly that nothing is stored or sent from the page. All inputs have visible `<label>`s; no placeholders carry meaning.
**Copy (`content.inquiry`):**
- eyebrow: `Povpraševanje`
- title (≤80): before `Povejte, kaj ` · em `potrebujete.`
- intro (≤220): `Označite, kar vas zanima, in pripravili bomo e-pošto z vašimi podatki. Pošljete jo sami, iz svojega e-poštnega programa.`
- legends (≤40 each): `Vrsta prostora` · `Katera opravila vas zanimajo` · `Posebnosti` · `Kako pogosto` · `Kdaj naj čistimo`
- kinds (2 × ≤30): `Poslovni prostori` · `Stanovanjski objekt`
- businessTasks (list, max 20 × ≤40): `Praznjenje košev za smeti` · `Praznjenje rezanega papirja` · `Brisanje miz` · `Brisanje pohištva` · `Čiščenje elektronskih naprav` · `Čiščenje vrat` · `Čiščenje sanitarij` · `Čiščenje čajne kuhinje` · `Sesanje poda` · `Pomivanje tal` · `Čiščenje vhoda` · `Čiščenje reklamnih napisov` · `Čiščenje oken` · `Generalno čiščenje enkrat letno` · `Generalno čiščenje dvakrat letno` · `Generalno čiščenje trikrat letno`
- homeTasks (list, max 20 × ≤40): `Kuhinja` · `Dnevna soba` · `Spalnica` · `Toaletni prostori` · `Hodnik` · `Terasa` · `Čiščenje oken` · `Globinsko čiščenje talnih oblog` · `Generalno čiščenje`
- specials (list × ≤40): `Delo na višini` · `Občutljivi materiali` · `Kodiran vstop`
- frequencies (list × ≤30): `Enkratno` · `Redno` · `Po dogovoru`
- times (list × ≤30): `Dopoldan` · `Popoldan` · `Ponoči` · `Ni pomembno`
- fields (≤40 each): place `Kraj objekta` · area `Površina v m²` · name `Ime in telefon` · message `Sporočilo`
- button (≤40): `Pripravi e-pošto`
- summary (≤60): `Izbranih opravil: {n}`
- note (≤200): `Podatki se ne shranjujejo in se iz te strani ne pošiljajo nikamor. E-pošto pošljete sami.`
- mail (all ≤80): subject `Povpraševanje za čiščenje` · greeting `Pozdravljeni,` · intro `zanima me čiščenje.` (gender-neutral on purpose) · signoff `Lep pozdrav` · empty `ni podatka`

### 5.7 Section: Vprašanja (`#vprasanja`, paper)
Native `<details>`/`<summary>` list (works without JS, keyboard friendly), question in Bricolage 650 `--fs-h3`, a thin `+` drawn in CSS that rotates 45° (transform) when open, hairline separators. First item open by default is NOT used (all closed). Cols 1–5 head, cols 5–12 list.
**Copy (`content.faq`):**
- eyebrow: `Vprašanja`
- title (≤80): before `Kar nas pogosto ` · em `vprašate.`
- items (list, max 8; q ≤90, a ≤320):
  1. `Kako izveste ceno čiščenja?` / `Okvirno ceno predlagamo na podlagi podatkov o prostoru: vrsti, kvadraturi, pogostosti in želenih opravilih. Pokličite ali pripravite povpraševanje zgoraj.`
  2. `Ali čistite tudi v času dopustov in bolniških odsotnosti?` / `Da. Možno je tudi samo nadomestno čiščenje poslovnih prostorov v času dopustov, bolniških ali drugih izrednih dogodkov.`
  3. `Ali čistite okna na višini?` / `Da. Čistimo tudi na višini in na težko dostopnih mestih. Po potrebi je mogoče čiščenje oken z dvižno košaro.`
  4. `Kaj zajema generalno čiščenje?` / `Generalno čiščenje prostorov, steklenih površin in talnih oblog, enkratno ali kot dodatek k rednemu čiščenju. Mogoče je tudi enkratno, letno ali polletno čiščenje oken, ribanje tal in globinsko čiščenje talnih oblog.`
  5. `Ali čistite po gradnji in ob selitvi?` / `Da. Opravimo generalno čiščenje po gradbenih delih in adaptacijah, čiščenje novogradenj, čiščenje ob selitvi ali po njej ter čiščenje po naravnih nesrečah, kot sta poplava ali požar.`
  6. `Kje delate?` / `Sedež podjetja je v Vodicah. Delujemo na območju celotne Slovenije, zato lahko za več objektov ponudimo enega izvajalca.` (client's own claim; flag)

### 5.8 Section: Kontakt (`#kontakt`, lacquer navy-950)
**Layout:** full-width lacquer band, large h2 left (cols 1–6) with a short body; right (cols 7–12): a definition list of contact lines (small-caps label, then the value in Bricolage 700 `--fs-h3`): phone (`tel:`), e-mail (`mailto:`), address (plain text, no map), Facebook (external link, `→`). Under the list, the PNG logo "seal" on a rounded paper card (≈200 px wide) with the legal name. One large primary button `Pokličite 041 205 696` (orange). A sparkle and the roof outline as a faint (`--navy-700`) ornament. No form, no map embed, no opening hours.
**Copy (`content.contactBand`):**
- eyebrow: `Kontakt`
- title (≤80): before `Pokličite ali ` · em `pišite.`
- body (≤220): `Povejte, kaj in kje čistite. Skupaj določimo naslednji korak.`

### 5.9 Footer (navy-950, continues the band)
Hairline top (`--rule-on-navy`). Row 1: `LogoMark` (on navy) + blurb. Row 2: legal name (`contact.company`), address, phone, e-mail, Facebook. Row 3: `© 2026 …`, "Na vrh" link. **No legal/privacy/cookie links.** Under the footer, last: `<NextSteps options={nextStepsOptions} submit={submitRequest} />`.
**Copy (`content.footer`):** blurb (≤120): `Čistilni servis za poslovne prostore, stanovanja in skupne prostore stavb.` · copyright (≤80): `© 2026 Čistilni servis Blišč Pro` (flag: update each January).

### 5.10 Meta and 404
- `meta.title` (≤60): `Blišč Pro – čistilni servis za poslovne prostore in domove` (58)
- `meta.description` (≤160): `Čistilni servis Blišč Pro: redno in generalno čiščenje poslovnih prostorov, stanovanj in skupnih prostorov stavb, oken in talnih oblog. Pokličite 041 205 696.` (158)
- robots stays noindex (scaffold). No sitemap, no JSON-LD, no OG image.
- `src/app/not-found.tsx`: title `Te strani ni.` · body `Vrnite se na začetek ali nas pokličite.` · link `Na začetek` (all via content `notFound`).

---

## 6. Technical spec and platform constraints

**Stack:** Next.js 16 App Router, TypeScript strict, no `any` (comment why if unavoidable), React 19, pnpm workspace. Read `node_modules/next/dist/docs/` before using any Next API you are unsure of. `params`, `searchParams`, `cookies()`, `headers()` are async; the proxy file is `src/proxy.ts`.

**Scaffold (you do this; no `spletne new-site`, no ADMIN_URL available):**
```bash
cd "/media/haz/New Volume/Work/boutique/worktrees/blisc-pro"
cp -rn templates/scaffold/. sites/blisc-pro/        # -n: do not overwrite RESEARCH.md / MASTER-PROMPT.md / research/
sed -i 's/__SLUG__/blisc-pro/' sites/blisc-pro/package.json   # name becomes @spletne-site/blisc-pro
pnpm install
cat > sites/blisc-pro/.env.local <<EOF
SITE_SLUG=blisc-pro
SITE_SESSION_SECRET=$(openssl rand -hex 32)
SITE_API_TOKEN=$(openssl rand -hex 32)
SITE_REVALIDATE_TOKEN=$(openssl rand -hex 32)
CONTROL_PLANE_URL=https://app.spletne.com
SITE_DEV_BYPASS=1
EOF
```
`.env*` is gitignored; never print or commit these. If `.env.example` lists other variables, follow it.

**NEVER edit:** `src/proxy.ts`, `src/app/gate/`, `src/app/api/revalidate/`, `src/lib/env.ts`, `src/lib/content.ts`, `src/app/next-steps/`, `src/lib/next-steps.ts`.

**Root layout** (`src/app/layout.tsx`): keep `export const dynamic = "force-dynamic"`; `generateMetadata` reads `t.meta.title/description` with `robots: { index: false, follow: false, nocache: true }`; `<html lang="sl" className={fontVariables}>`; skip link; Header; `<main id="main">{children}</main>`; Footer; then `<NextSteps options={nextStepsOptions} submit={submitRequest} />` **last**; then `RevealObserver`. Import `@/styles/globals.css`. Pattern: `sites/klingroup/src/app/layout.tsx` and `sites/v-servis/src/app/layout.tsx`.

**Content (`src/content.ts` + `src/content/*.ts`):**
- Assemble like `sites/v-servis/src/content.ts`: `defineContent(section("Website", { ...coreShape, ...pageShape }), { ...coreDefaults, ...pageDefaults })`, with shapes/defaults split into `src/content/core.ts` (meta, brand, nav, contact, footer, notFound) and `src/content/page.ts` (hero, services, spaces, about, process, inquiry, faq, contactBand). Type helper `src/lib/types.ts`: `export type Content = (typeof content)["defaults"]`.
- Helpers only from `@spletne/content`: `text(label, { multiline?, max? })`, `title(label)`, `image(label)`, `list(label, itemSchema, max?)`, `section(label, shape)`, `defineContent`. Use `title()` for every heading that has an accent word (`before`, `em?`, `after?`; render `em` as `<em>` only when present, via `Title`). Defaults must respect every `max`.
- **Field labels are English**; **defaults are the Slovenian copy of Section 5**. Group by page section so the partner finds them (`hero`, `services`, ...). Give list items a stable visible key (name/term/question) for React `key`.
- Optional/empty slots (`brand.since`, `about.teamLine`): `text()` with default `""`; components render nothing when empty.
- **No letter-containing string literals in JSX**, including `alt`, `aria-label`, `title`, `placeholder`, `label`. Symbols such as `→`, `©`, `+`, `/` are allowed. Strings in non-JSX code (class names, ids, URLs built from content, structural data like the service ids) are fine. Template strings used by code (`{n}`) live in content.
- Decorative SVGs use `aria-hidden="true"`; informative ones get labels from content.
- Structure that is not text lives in `src/lib/site.ts` (anchor ids, service keys, art mapping, optional `photo`), as `sites/v-servis/src/lib/site.ts` does.
- After defining the content, run `pnpm --filter @spletne/cli spletne lint blisc-pro`. `sync-schema` needs `ADMIN_URL`/`ADMIN_API_KEY` (not available): do not run it; note it in `HANDOFF.md` ("run `spletne sync-schema blisc-pro` once the admin record exists").

**Assets:** import from `src/assets/` so Next bundles and hashes them (the gate covers `/_next/static`); never hot-link, never use `public/` for client assets. Only `src/assets/logo.png` (copy of `research/assets/logo-new-cropped.png`) is a raster. Use `next/image` with imported data (`placeholder="empty"`, explicit `width`/`height` or `sizes`). Fonts: `next/font/local` from `src/fonts/`. **No analytics, trackers, third-party scripts, CDN fonts or remote images.** Favicon: `src/app/icon.svg`. `robots` noindex. Do not add sitemap. No legal text or links. Forms never post anywhere (only `mailto:`/`tel:`).

**Accessibility and quality:** one `h1`; heading order without skips; visible focus (`--focus-on-paper`/`--focus-on-navy`, 3px, offset 3px, never `outline: none` without replacement); all interactive targets ≥44×44 on touch; AA contrast with the measured token pairs above; links distinguishable without colour; `prefers-reduced-motion` handled in CSS and JS; `prefers-contrast` not required; no layout shift (reserve art sizes, explicit image dimensions, `font-display: swap` with the documented fallback settings); responsive 360 to 1920 without horizontal scroll; `scroll-behavior: smooth` only when motion is allowed; `scroll-margin-top` on every anchor target = header height + 16px.

**Performance targets:** LCP < 2.5 s on a mid phone profile (the hero is text and SVG; the largest asset is two preloaded font files), CLS 0, total JS small (only Header, HeroSheen, ServiceIndex, RoofLine, InquiryBuilder, RevealObserver are client components).

**CSS:** one `src/styles/globals.css` with the tokens (4.3), a small reset, `@font-face` NOT needed (next/font does it), utility classes you actually use. No Tailwind, no CSS-in-JS runtime. Use CSS custom properties for the lacquer/paper themes (`[data-surface="navy"]` swaps `--ink`/`--logo-ink`/focus colours).

**Git for the build agent:** stay on branch `feat/site-blisc-pro` in `/media/haz/New Volume/Work/boutique/worktrees/blisc-pro`. Work only in `sites/blisc-pro/` (plus the generated `pnpm-lock.yaml` change if `pnpm install` modifies it: commit it with the scaffold commit). Never edit or cd into `/media/haz/New Volume/Work/boutique/platform` or the other worktrees (you may read `platform/sites/*` only for reference patterns). Conventional commits, one short line, one logical change each, **no co-author trailers, no attribution lines**, identity from the configured git config only. `*.md` is gitignored: use `git add -f` for `HANDOFF.md`. **Never push; never touch other branches.** Suggested commits: `feat(blisc-pro): scaffold site and fonts` · `feat(blisc-pro): design system and content` · `feat(blisc-pro): hero, services and spaces` · `feat(blisc-pro): about, process, inquiry, faq, contact` · `fix(blisc-pro): polish, a11y and motion` · `docs(blisc-pro): handoff`.

---

## 7. Asset plan

| Asset | Source | Where | Notes |
|---|---|---|---|
| Logo PNG (seal) | `research/assets/logo-new-cropped.png` | `src/assets/logo.png` | Footer/contact card only, on paper. 758×656; display ≤ 240 px wide. |
| Logo SVG lock-up | Section 4.6 | `src/components/LogoMark.tsx` | Header, mobile menu, footer; two colour modes. |
| Favicon | Section 4.6 | `src/app/icon.svg` | Navy square, orange roof, sparkle. |
| Fonts | npm tarballs (Section 4.4) | `src/fonts/*.woff2` + OFL texts | 4 files, ≈115 KB total. |
| Art | Section 4.5 | `src/components/art/*.tsx` | Six panels, `RoofOrnament`, `Glint`. |
| Photos | none | n/a | Shot list in HANDOFF. |

Never use or commit the AI renders from blisc1.si.

---

## 8. Build process (in order) and QA

1. **Re-verify the facts:** `curl -sL https://blisc1.si/` (phone, FB link, brand wording) and the Bizi page; log any difference in HANDOFF.
2. **Scaffold** (Section 6), fonts, `globals.css` tokens, `layout.tsx`, `content.ts`. Run `spletne lint`, `pnpm typecheck`. Commit.
3. **Design system first:** tokens, type, Button, Eyebrow, Title, Glint, LogoMark, surfaces; add a temporary style-tile route only locally (do not commit it).
4. **Sections in order:** Header + Hero (with the sheen) → Services + art → Spaces → About → Process (roofline) → Inquiry → Faq → ContactBand → Footer → not-found. Commit per logical chunk.
5. **Polish:** hover/focus/empty/active states, the reduced-motion pass, mobile bar and menu, print not required.
6. **Run:** `pnpm --filter @spletne/cli spletne lint blisc-pro`; `cd sites/blisc-pro && pnpm typecheck && pnpm build`; fix everything. `pnpm dev -p 3202` (never 3100/3101; do not use `pkill -f`) with `SITE_DEV_BYPASS=1`. View it in headless Chromium (playwright-core from `/media/haz/New Volume/Work/boutique/platform/node_modules`, browser in `~/.cache/ms-playwright`; write the script in the scratchpad, not in the repo) at 360, 390, 768, 1024, 1280, 1536 and 1920 px; look at the screenshots.
7. **QA checklist (report results with evidence):**
   - [ ] One `h1`; heading order; landmarks; skip link works; all anchors land correctly below the sticky header.
   - [ ] Keyboard-only pass: every control reachable, visible focus, mobile menu traps nothing and Escape closes it; `<details>` FAQ toggles with Enter/Space.
   - [ ] Contrast: spot-check every text/background pair against the token table; `--orange-500` never used for text on paper.
   - [ ] `prefers-reduced-motion: reduce` (emulate in Chromium): no animation anywhere, final states visible, sheen static at 200, roofline fully drawn.
   - [ ] No horizontal scroll at 360; wordmark never clipped incorrectly (cropped only at the panel bottom by design); no CLS.
   - [ ] Č š ž render in Bricolage/Albert everywhere (no Arial fallback glyphs), including the SVG logo text and the sheen wordmark.
   - [ ] The inquiry builder: change every control, confirm the `mailto:` href updates, is ≤ ~1800 chars, opens the mail client with subject and body; the page makes no network request on interaction (check the network log).
   - [ ] Network log on load: only same-origin requests (no Google Fonts, no analytics).
   - [ ] `pnpm --filter @spletne/cli spletne lint blisc-pro` passes; `pnpm typecheck` and `pnpm build` pass; no `any`.
   - [ ] **Grep list** (source and built output): `lorem`, `TODO`, `placeholder` (as visible text), `href="#"`, `about:blank`, `eden vodilnih`, `vrhunsk`, `brezhibn`, `najboljš`, `Pivk`, `Plahuta`, `DALL`, `2008` (must appear only if `brand.since` was deliberately enabled; by default zero hits in rendered HTML), `300 000`, `300k`, `šest` (only if `teamLine` enabled), `Blišč1`, `harashop`, `klingroup`, `Šmartno`, `Tonija`, `@import url(http`, `fonts.googleapis`, `<script src="http`. Also grep content for ASCII-fied Slovenian (`ciscenje`, `cistilni`, ` c `) in visible strings.
   - [ ] Every factual sentence on the page traces to Section 2 (list the mapping in HANDOFF).
   - [ ] Proofread all Slovenian (diacritics, formal "vi", `kot sta poplava ali požar` dual form); flag anything unsure for a native speaker.
   - [ ] The `NextSteps` block renders last under the footer and is not covered by the mobile bar.
   - [ ] Design review against Section 4.13: tick every blacklist item.

---

## 9. HANDOFF.md template (create `sites/blisc-pro/HANDOFF.md`, `git add -f`)

```md
# Čistilni servis Blišč Pro (Irenca De Gaia s.p.): preview handoff

Preview site (gated, noindex), single page, Slovenian only. All visible text is in `src/content/*.ts` (assembled in `src/content.ts`). Built from MASTER-PROMPT.md; research in RESEARCH.md.

## What was built
Sections in order, signature interaction (HeroSheen), roofline method, inquiry builder (mailto only), fonts (Bricolage Grotesque + Albert Sans, OFL, self-hosted), art system. Commands run and results: lint / typecheck / build, screenshots reviewed (widths), reduced-motion checked.

## Not done on purpose (platform preview rules)
- No form posts anywhere: inquiry builder composes a mailto only. For go-live: real contact form with a server route and auto-acknowledgement, cookieless analytics (tel clicks), drop noindex, sitemap/robots, real legal pages supplied by the client.
- No legal text or links. No photos (none exist). `sync-schema` not run (no ADMIN_URL/ADMIN_API_KEY); run `spletne sync-schema blisc-pro` once the admin record exists.

## Facts and sources used
(table: each sentence/fact on the page -> source from MASTER-PROMPT section 2)

## Differences found on re-check (date)
(blisc1.si / Bizi vs. brief)

## Open questions for the client
1. Is "od leta 2008" correct, and what started then? (register: s.p. entered 3 Mar 2008). Slot `brand.since`, ready text "Čistimo od leta 2008."
2. blisc1.si is live today (WordPress, AI images, renamed "BliščPro" in Sept 2026). Will it be replaced by this site? Redirect plan?
3. Which e-mail address should the site and the inquiry button use? (blisc1@gmail.com is from Bizi, not on the live site)
4. Confirm the Vodice address (Šinkov Turn 35C, moved 1 Sep 2026) and whether to show it.
5. Service area: "celotna Slovenija" is the client's old claim. Real regions? (FAQ "Kje delate?")
6. Team size: may we say "ekipa šestih" (slot `about.teamLine`)? Registry says 5 to 9.
7. Named reference clients and permission to show names/logos (none shown).
8. "Ekološko čiščenje": what products/standards stand behind it?
9. Opening hours or "nonstop" availability (the 2022 site said INFO NONSTOP).
10. Phone: is 041 205 696 the right number to publish (it is on every source)?
11. Owner line "Podjetje vodi samostojna podjetnica Irenca De Gaia": OK to publish her name? Photo or quote?
12. Vector logo (SVG/AI/PDF); the PNG works only on light backgrounds.
13. Real photographs (shot list below).

## Review flags
- Slovenian copy needs a native-speaker proofread.
- Copyright year in the footer is static ("© 2026").
- Revenue (≈300 k€) and exact team size from the partner are deliberately not on the site.
- Registry look-alikes (BLIŠČ d.o.o., EURO BLIŠČ d.o.o.) are not this business; never link or mention.
- Former trade names containing a former surname must not be used.
- Design rationale: Š/Č carons as "roofs"; roof + sparkle from the logo; lacquer navy + orange glint.

## Photo shot list (replace art when available)
(list from MASTER-PROMPT 4.5 with aspect ratios and which service panel each replaces)
```

---

### Final check before you say "done"
Run lint, typecheck and build and report their real output. Report: screenshots viewed (widths), the grep results, the reduced-motion check, the network-log check, and every open question. Do not claim a check passed without running it. Do not push.
