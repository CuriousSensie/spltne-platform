# Čistilni servis Blišč Pro (Irenca De Gaia s.p.): preview handoff

Preview site (gated, noindex), single page, Slovenian only. All visible text is in `src/content/*.ts` (assembled in `src/content.ts`). Built from MASTER-PROMPT.md; research in RESEARCH.md.

## What was built
Page order: `Hero` (lacquer) · `Storitve` (paper) · `Prostori` (paper-2) · `Podjetje` (inset lacquer panel) · `Sodelovanje` (paper) · `Povpraševanje` (mist) · `Vprašanja` (paper) · `Kontakt` + footer (navy-950), then the platform `NextSteps` block last. Header (transparent over the hero, paper after 24 px, full-screen lacquer menu below 1024 px) and a phone-only `MobileBar` below 768 px.

- **Signature, "Sijaj"** (`HeroSheen`): a tone-on-tone engraved BLIŠČ (the carons of Š and Č read as roofs) with a skewed light band. It sweeps once on load, follows the pointer on hover devices (lerp 0.12 per frame, loop stops when idle), sweeps again on tap on touch devices, drifts with scroll, and is `aria-hidden`. Reduced motion: no sweep, no tracking, `--p` fixed at 200. `will-change` only while the hero is on screen.
- **Services**: numbered index (outline numerals, the row nearest the viewport centre "wakes") plus a sticky art panel from 1024 px that cross-fades between six vector panels (`src/components/art/*`). `Photo` replaces an art panel once a service in `src/lib/site.ts` gets a `photo`.
- **Prostori**: typographic wall with grow-underline and a landing sparkle on hover, focus-within and tap.
- **Podjetje**: inset lacquer panel with the roof watermark and the "Kako delamo" `<dl>`.
- **Sodelovanje**: `RoofLine`, a roof that draws with scroll (desktop) or a vertical rail (phones); nodes and steps light up at 0 / 0.33 / 0.66 / 1.
- **Povpraševanje**: `InquiryBuilder`, composes a `mailto:` only (kind, tasks that switch with kind, specials, frequency, time of day, place, area, name and phone, message). No network request on interaction.
- **Vprašanja**: native `<details>`, all closed. **Kontakt**: phone, e-mail, address, Facebook, big call button, PNG logo as a "seal" on a paper card (once).
- Fonts: Bricolage Grotesque + Albert Sans (OFL-1.1, texts in `src/fonts/`), latin and latin-ext loaded separately, `adjustFontFallback: false`. Art system: Roof, Sparkle, Sheen, Pass as inline SVG/CSS. Favicon `src/app/icon.svg`. 404 via `content.notFound`.

### Commands run and results (2 Dec 2026)
- `pnpm --filter @spletne/cli spletne lint blisc-pro`: `lint ok`.
- `pnpm typecheck`: clean. `pnpm build`: compiled, no errors.
- `pnpm dev -p 3202` + headless Chromium 1255 (playwright-core from the platform checkout), screenshots in `/tmp/claude-1000/blisc-pro-shots/` (outside the repo). Viewed: 360 (full page), 768 (full page, reduced motion), 1024 (full page, reduced motion), 1280 (full page), 1920 (full page, reduced motion), plus viewport shots at 360/768/1024/1280/1920, scrolled states (services panel, roofline, inquiry, FAQ), the six art panels, wall hover, mobile menu, 404.
- No horizontal scroll at 360, 768, 1024, 1280, 1920 (`scrollWidth == clientWidth`). No console errors in the page except the `NextSteps` server log "could not read the preview status: HTTP 404" in dev, because the slug is not registered in the control plane yet (expected; not a site error).
- Network: all requests same-origin (`/_next/static/...`); zero requests during every inquiry interaction.
- Fonts: Chromium's platform-font report shows č š ž in the h1, wordmark, logo and wall rendered by Bricolage Grotesque, body text by Albert Sans (no Arial glyphs).
- Reduced motion (emulated): sheen `--p` = 200, 0 running animations, roofline `--draw` = 1 with all steps lit, all reveal elements at opacity 1.
- Keyboard: skip link first, then logo, five nav links, header buttons, hero buttons, inquiry inputs; focus ring 3 px (navy on paper, orange on navy). Mobile menu: opens, focus moves to Close, Escape closes and returns focus to the opener, body scroll lock released, links close it. FAQ toggles with Enter and Space. All seven anchors land below the header (top = 88 px; header 56 px compact + `scroll-margin-top` 72 px), both by fresh load and by header click.
- Inquiry: `mailto:` href updates for every control; typical href about 460 chars; worst case (all 16 business tasks + 600-char message of `č`) 1754 chars (capped at 1800 by trimming the message first).
- CLS measured with a layout-shift observer over load + full scroll: 0.0004 at 1280 and 0.0032 at 390 (font swap; not exactly 0).
- Touch: tap on the hero starts a sweep (verified with a touch tap, `--p` moves from 200 to 378 mid-sweep and returns to 200).
- Grep list on the dev-rendered HTML and on `src`: zero hits for `lorem`, `TODO`, `href="#"`, `about:blank`, `eden vodilnih`, `vrhunsk`, `brezhibn`, `najboljš`, `Pivk`, `Plahuta`, `DALL`, `2008`, `300 000`, `300k`, `šest`, `Blišč1`, `harashop`, `klingroup`, `Šmartno`, `Tonija`, `fonts.googleapis`, `@import url(http`, `<script src="http`, ASCII-fied Slovenian. `2008` and `šest` appear only inside admin field labels in `src/content/*.ts` (the "ready text" hints), never rendered. The single `placeholder=` in the HTML comes from the platform `NextSteps` order form, not from this site. (The page is `force-dynamic`, so there is no prerendered HTML to grep; the dev server's HTML was used.)

## Not done on purpose (platform preview rules)
- No form posts anywhere: inquiry builder composes a mailto only. For go-live: real contact form with a server route and auto-acknowledgement, cookieless analytics (tel clicks), drop noindex, sitemap/robots, real legal pages supplied by the client.
- No legal text or links. No photos (none exist). `sync-schema` not run (no ADMIN_URL/ADMIN_API_KEY); run `spletne sync-schema blisc-pro` once the admin record exists.
- Scaffolded by hand (no ADMIN_URL): `.env.local` is local only and gitignored (`SITE_DEV_BYPASS=1`, `SITE_INSECURE_COOKIES=1`); real secrets for Vercel come from `new-site`.

## Deviations from MASTER-PROMPT.md
- **Wordmark size**: `--fs-wordmark` is `clamp(6.5rem, 31vw, 25rem)` instead of 27vw, so BLIŠČ fills the width on phones and tablets; the hero pulls the wordmark up by 0.26em under the buttons so its top is visible in the first screen.
- **Sweep end**: after the band leaves the word on the right it does not swish back; it fades in at rest (`--p` 200) over 700 ms. Sparkles pop from -45° to 0° (end upright like the logo) instead of 0° to 45°.
- **Logo**: viewBox cropped to `0 3 146 34` and PRO moved to x = 114.5 so it sits against "Blišč"; heights 42 px (34 px when the header is compact, 31 px below 420 px) keep PRO at about 10 to 14 px. On paper the PRO text uses `--orange-text` (`--logo-pro`) because 11 px orange-500 on paper is illegible; the roof and sparkle stay orange-500.
- **Hero roof ornament** is 40 % opacity below 1280 px (the title runs across it there) and 90 % from 1280 px up; 32 % on phones.
- **Roofline draw range**: 80 % to 40 % of the viewport over the roof block (not 75 % to 25 % of the section) so the last step is already lit while it is read. The roof stroke does not use `non-scaling-stroke` (it breaks `pathLength` dashes). Between 768 and 1023 px the step texts are left-aligned (centred and right-aligned only from 1024 px).
- **Services tags** use a small orange dot instead of "·" (a trailing/leading separator looked broken when tags wrap).
- **Reveal and dim states** are gated with `@media (scripting: enabled)` so nothing is hidden without JavaScript.
- `placeholder="empty"` on `next/image` is omitted (it is the default, and the JSX lint flags the attribute name).
- Inquiry: radio chips can be un-selected by clicking again; optional questions that were not answered are left out of the mail; `mail.empty` is used when no task is chosen; the message is trimmed first if the link would exceed 1800 chars; the link carries only the subject until the page has hydrated (no JS).
- Extra content fields added for accessibility strings: `nav.menu`, `nav.menuPanel`, `nav.quickBar`, `nav.newTab` (and `Meni` / `Hitra dejanja` / `(odpre se v novem zavihku)` as defaults). The header "Povpraševanje" ghost button shows from 1280 px.
- Slovenian copy is verbatim from the master prompt; no `max` was exceeded and no correction was needed.
- Section anchors use `/#id` links so they also work from the 404 page.

## Facts and sources used
| On the page | Source (MASTER-PROMPT section 2) |
|---|---|
| Brand name, "Čistilni servis", PRO | 2.1 (Bizi/AJPES, logo) |
| Legal name in contact band, footer | 2.1 registered long name (Bizi) |
| Phone 041 205 696 everywhere | 2.2 (Bizi, live site, 2022 site); re-checked live on 2 Dec 2026 |
| E-mail blisc1@gmail.com (contact, footer, mailto) | 2.2 (Bizi only; flagged) |
| Address Šinkov Turn 35C, 1217 Vodice; "Čistilni servis · Vodice" eyebrow; FAQ "Sedež podjetja je v Vodicah" | 2.2 register change 1 Sep 2026 (flagged) |
| Facebook link | 2.2 (linked from blisc1.si; re-checked) |
| Poslovni prostori copy and tags (offices, meeting rooms, tea kitchens, shops, bars, public offices, schools, kindergartens, fixed terms by agreement) | 2.3 Poslovni prostori + 2022 page |
| Substitute cleaning during holidays, sick leave, extraordinary events (principle, FAQ 2) | 2.3 Poslovni prostori |
| Stanovanjski objekti copy (dwellings, houses, shared areas of multi-apartment buildings) | 2.3 Stanovanjski objekti |
| Generalna čiščenja, windows (one-off/yearly/half-yearly, height, lifting basket optional), floor scrubbing, deep cleaning of floor coverings, machines, move/post-construction/new builds/flood and fire | 2.3 Generalna čiščenja |
| "Ekološko čiščenje" principle | 2.3 (client claim; flagged) |
| Principles: terms by agreement, discretion/own initiative/personal responsibility, quick resolution, friendly and professional communication, trust | 2.3 stated values |
| "Majhna ekipa" | 2.1 size band 5 to 9 (no number printed) |
| "Podjetje vodi samostojna podjetnica Irenca De Gaia" | 2.1 owner by name/role (flagged) |
| Four process steps, "Povpraševanje je informativne narave", price proposal from the data | 2.3 inquiry logic (2022 forms, RESEARCH 2.2) |
| Inquiry task lists, specials, frequencies, times | RESEARCH 2.2, 2022 inquiry forms |
| FAQ "Delujemo na območju celotne Slovenije" | 2.3 service area, client's own claim (flagged) |
| FAQ price answer | 2022 forms (price proposed from room type, area, frequency, tasks) |
| Meta title/description, footer blurb | derived from the above only |
| Not on the page by design: founding year, team number, revenue, hours, response times, prices, references, certifications, "free site visit" | 2.4 |

## Differences found on re-check (2 Dec 2026)
- blisc1.si re-fetched: still live (title "Čistilni Servis BliščPro - profesionalni pristop čiščenju"); phone `041 205 696` and the Facebook link `profile.php?id=61559038740882` unchanged; no e-mail, no Šinkov Turn address on the page. No difference to the brief. Bizi was not re-fetched (taken as researched).

## Open questions for the client
1. Is "od leta 2008" correct, and what started then? (register: s.p. entered 3 Mar 2008). Slot `brand.since` (empty, hidden). PENDING CONFIRMATION. Ready text "Čistimo od leta 2008." It renders under the hero buttons and in the Podjetje panel.
2. blisc1.si is live today (WordPress, AI images, renamed "BliščPro" in Sept 2026). Will it be replaced by this site? Redirect plan?
3. Which e-mail address should the site and the inquiry button use? (blisc1@gmail.com is from Bizi, not on the live site)
4. Confirm the Vodice address (Šinkov Turn 35C, moved 1 Sep 2026) and whether to show it.
5. Service area: "celotna Slovenija" is the client's old claim. Real regions? (FAQ "Kje delate?")
6. Team size: may we say "ekipa šestih" (slot `about.teamLine`, empty, hidden; ready text "Smo ekipa šestih ljudi.")? Registry says 5 to 9.
7. Named reference clients and permission to show names/logos (none shown).
8. "Ekološko čiščenje": what products/standards stand behind it?
9. Opening hours or "nonstop" availability (the 2022 site said INFO NONSTOP).
10. Phone: is 041 205 696 the right number to publish (it is on every source)?
11. Owner line "Podjetje vodi samostojna podjetnica Irenca De Gaia": OK to publish her name? Photo or quote?
12. Vector logo (SVG/AI/PDF); the PNG works only on light backgrounds.
13. Real photographs (shot list below).

## Review flags
- Slovenian copy needs a native-speaker proofread. Points worth a look: "Pošljete jo sami" (inquiry intro), "Izbranih opravil: {n}", the dual form "kot sta poplava ali požar" (kept as in the brief), "Čistimo tam, kjer delate in živite", and the mail intro "zanima me čiščenje." (gender-neutral on purpose).
- Copyright year in the footer is static ("© 2026").
- Revenue (about 300 k€) and exact team size from the partner are deliberately not on the site.
- Registry look-alikes (BLIŠČ d.o.o., EURO BLIŠČ d.o.o.) are not this business; never link or mention.
- Former trade names containing a former surname must not be used.
- Design rationale: Š/Č carons as "roofs" (the wordmark's carons are literally roof chevrons); roof + sparkle from the logo; lacquer navy + orange glint.
- Mobile header at 360 px: logo, phone pill and menu icon share one row (the "Meni" label appears from 420 px).

## Photo shot list (replace art when available)
Ask for original RAW/JPEG files, at least 2400 px on the long edge. Set `photo` on the service in `src/lib/site.ts` (the sticky panel then shows the photo; focal point via `Photo`).
1. Windows cleaned from a lifting basket or ladder, shot from the inside and the outside, daylight (16:9 and 4:5). Replaces panel 4, "Okna in steklene površine".
2. A floor machine on a polished or scrubbed floor, low angle with reflections (3:2). Replaces panel 5, "Talne obloge".
3. An office after cleaning: desks clear, daylight, nobody in frame (4:3 and 16:9). Replaces panel 1, "Poslovni prostori".
4. A stairwell or entrance of a multi-apartment building, cleaned (4:5). Replaces panel 2, "Stanovanjski objekti".
5. Close-up of deep cleaning of a carpet or floor covering with the machine in frame (1:1). Alternative for panel 5, or panel 3, "Generalna čiščenja".
6. Before/after pairs of the same frame (post-construction, a floor) (3:2). Replaces panel 6, "Po gradnji, selitvi in nesrečah".
7. The team at work in work clothes, faces only with consent (3:2). For the Podjetje panel (no slot built yet).
8. The vehicle or equipment, tidy (4:3). Spare (no slot built yet).
