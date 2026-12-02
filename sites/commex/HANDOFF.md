# HANDOFF — commex preview

## Status
Built from MASTER-PROMPT.md. Checks run locally on branch `feat/site-commex`:
- `pnpm --filter @spletne/cli spletne lint commex` -> `lint ok`
- `cd sites/commex && pnpm typecheck` -> clean (`tsc --noEmit`, no output)
- `pnpm build` -> compiled, TypeScript finished, 4/4 pages generated (`/`, `/_not-found`, `/api/revalidate`, `/gate`, `/icon.png`)
- `pnpm dev -p 3203` + headless Chromium (playwright-core): screenshots at 360, 390 (menu), 768, 1280, 1920 (not taken: 1024, 1536). No horizontal scroll at 360/768/1280/1920 (scrollWidth == clientWidth). No console errors from the site (only the platform next-steps block logs a 404 for the preview status offline, plus WebGL driver notes from its shader).
- Višinomer driven by scrolling each step to the viewport centre: `data-active` 0..5, `--h` 0/5/12/15/40/40, marker transform 0/-70/-168/-210/-560/-560 px; 800 ms transition normally, 0 s under `prefers-reduced-motion: reduce`.
- Reduced motion: no `.rv` element hidden; JS disabled: no `.rv` hidden, timeline bars not scaled, marker at 0.
- Keyboard: skip link first, 3 px focus outline on every control (blue on light, hi-vis on navy), mobile menu focus trap + Esc returns focus to the opener, body scroll lock released. Form: empty submit shows the three Slovenian errors in an `aria-live` region and focuses the first invalid field; valid submit builds the `mailto:` (percent-encoded).
- Network: only own origin during page load (no third-party requests). Anchors from header/footer/areas all resolve. One `h1`, every `img` has an `alt` attribute.
- Contrast (computed from tokens): ink/paper 15.7, blue/white 13.5, ink/hivis 13.6, red/white 5.9, on-dark/ink 15.7, on-dark-2/ink 7.35, ink-2/paper 7.0.
- Source and rendered-HTML grep for the forbidden-term list: no hits except the CSS string `100%` (width values, false positive of the `100 ?%` pattern), `placeholder` as a next/image prop name in the RSC payload, and one `placeholder` attribute inside the platform's own NextSteps order form (not editable).
- `sync-schema` not run (no admin access). No dev style tile was built.

## What is on the page
Utility bar, sticky header (scroll-spy, compacting, full-screen mobile menu), hero with the ruler-plate teaser (Sl. 01), proof strip, areas index, Čiščenje (rhythm week strips + general-cleaning checklist), Tla in kamen (three staggered plates), **Doseg / Višinomer** (sticky SVG height gauge, six steps, four plates), Oprema (mat pattern band), Reference (current clients list, timeline of 37 clients computed from data with a sticky axis and `scaleX` reveal, façade list), Podjetje (pull quote, OZS plaque, makers strip), Zaposlitev, Kontakt (yellow/white split, mock mailto form), footer, 404. All text in `src/content/*.ts`; slovenian typography (no line break after k/s/v/z, non-breaking space before units) is applied at render time by `src/lib/typo.ts`.

## Deviations from the master prompt
- Doseg plates: step 12 m carries the ground-pole photo (Sl. 05), step 40 m carries the before/after (Sl. 07), because a ground-pole picture under "Z dvigali" would mislead. The brief put before/after at 12 m. One plate per step, none for 0 and 5 m. Plate numbers follow DOM order (hero 01, floors 02-04, height 05-08).
- Logo: the raster is 142 px, so it is shown at 56 px (44 px compact on mobile, 64 px in the footer) with a live-text wordmark lock-up (Archivo) instead of an enlarged image. No vector exists.
- `/#id` root-relative anchors instead of bare `#id`, so header and footer links also work from the 404 page.
- `images.qualities: [75, 80]` added in `next.config.ts` (Next 16 only serves listed qualities; the brief asks for 80).
- Header: below 480 px the "Service Group" line under the wordmark is hidden so logo, call and menu fit at 360 px.
- Timeline row gets the name once for assistive tech (visually hidden "name, od X do Y"); the visible name is `aria-hidden`.
- Week strip: weekly row uses a hi-vis cell, daily five navy cells, periodic five dashed cells.
- Tla "manufacturer footnote" is the section lead itself (the only text naming the makers); not repeated.
- Zaposlitev role rows are `mailto:` links with subject "Zaposlitev: <role>" so the arrow is not a dead affordance.
- No Slovenian text needed correcting; all `max` limits hold (enforced by `defineContent`).
- Names kept as the master data publishes them: "INTERUROPA d.d." and "ATAC ŠPORT ELAN" look like possible spelling slips (Interevropa?) and should be confirmed.

## Open questions for the client
1. Which is the "other business"? We assumed "Trgovina in zastopstvo" (legal name says "storitve in trgovina"; the 2015 site had that nav item). Product range, brands/zastopstva, webshop wanted? -> a separate Commex Oprema site. Or is it a height-works brand?
2. Headcount to show (registry 20-49; partner note says 43) and OK to show it? Revenue is never shown.
3. "Od leta 1992" (own site) vs registry entry 18.09.2000 vs "30 let": confirm wording.
4. Who is the director/legal representative to name (representative changed 04/2025)? Photo/quote if wanted.
5. Photos: who owns the photos on the current site (we used 8 work photos at <= 1180 px)? Please send originals: crew at the lift, façade before/after, machines, vehicles, team portrait (with consent), product shelf, logo as vector.
6. References: confirm permission to publish ~37 past clients with years; does "2025" mean ongoing? "Heildeberg Novo mesto" (unclear name, dropped); MPRS-ZPKZ listed twice (1999-2006 vs 1998-2003). Confirm spelling of INTERUROPA / ATAC ŠPORT ELAN.
7. Prices: undated informational price list exists (cenik.pdf). Publish? If yes, give current date/prices.
8. Capability claims to reconfirm: 400 m²/h with 4 workers, two mobile osmosis units (4 m³/h), HIAB to 40 m (own or hired lifts? the price list shows lift rental), 15 m interior platforms.
9. Certificates (ISO 9001/14001, safety training for work at height, insurance)? None shown on the page.
10. Opening hours (najdi.si says Mon-Fri 08-16), HR contact e-mail (current site: sabina@commex.si, kept off the page), social profiles.
11. "Domače lastništvo" wording on the Podjetje block (derived from registry class + OOZ NM profile).
12. Weekly cleaning day, minimum contract, area covered beyond Dolenjska: not stated, not shown.
13. Visokotlačno parno čiščenje (300 bar/150 °C) and other services from 2010-2015 news: still offered? Not on the page.
14. OZS plaque logo is shown (proof strip and Podjetje); remove if the client prefers text only.

## Shot list for the client
(1) crew in hi-vis next to the lift platform with the building in frame (3:2, 4:5); (2) telescopic-pole washing a glass façade from ground, low angle (3:2); (3) before/after of one façade or roof, same framing (1:1 pair); (4) floor machine on marble/terrazzo with reflections (3:2); (5) osmosis mobile unit + hydrant hookup (3:2); (6) crew vehicles in front of Kočevarjeva 3 (16:9); (7) team portrait for the Podjetje block (3:2, with consent); (8) a stocked shelf/display of mats, agents, machines for the Trgovina block (4:3); (9) vector or >= 512 px logo; (10) crew with machines indoors in a production hall (16:9).

## Flags
- Current site defects (see RESEARCH.md section 2) incl. hreflang to foreign comex.si, tel:// format, generic title.
- Production note: a one-page site loses keyword depth that the old multi-page site had ("čistilni servis Novo mesto", "čiščenje na višini", "pranje fasad"). Recommend sub-pages or the micro-site before launch; keep a redirect map.
- Logo is a 142 px raster; request the vector.
- Third-party names (references, equipment makers, OZS logo) shown as text/small mark by the client themselves; confirm.
- No legal pages/links by platform rule. sync-schema not run (no admin access).
- Atkinson Hyperlegible Next draws a slashed zero; it shows in phone numbers set in the text face (utility bar, footer). Display numerals (Archivo) are unslashed.

## Next sites
1. Commex Oprema (trade/B2B catalogue + enquiry). 2. Optional "Višinska čiščenja" micro-site.
