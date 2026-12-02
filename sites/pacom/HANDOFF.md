# Pacom: preview handoff
Preview of a single-page site (gated, noindex), Slovenian only. All visible text in `src/content/*.ts` (assembled in `src/content.ts`, editable in the admin). Run: `SITE_DEV_BYPASS=1` is in `.env.local`; `pnpm exec next dev -p 3201` in this folder. Checks: `pnpm --filter @spletne/cli spletne lint pacom`, `pnpm typecheck`, `pnpm build` (results below).
Note: the repo `.gitignore` ignores `*.md`; use `git add -f`.

## What is built
Header (sticky, hairline on scroll, mobile menu with focus trap, mobile bottom bar) · Hero with the animated work-order sheet and the seal · Proof strip (static, no counters) · Services ledger (6 rows, sticky crossfading photo on desktop, own photo per row on mobile) · Method "Dogovor, delo, podpis" (5 steps, ticks, connecting rule, signature, "Brez pavšala" callout) · Trust (7 logos, 3 testimonials, memberships line) · Team (photo, text, 2 employee voices) · FAQ (7, native `details`) · Inquiry: work-order builder -> `mailto:` (the signature interaction) with sticky order sheet and contact card · Closing band · Footer · 404 · favicon. No analytics, no external requests, nothing posts anywhere.

Signature interaction: the visitor chooses chips (premises, kind, frequency) and types place, name, phone; each line "writes" itself onto a paper sheet with a ballpoint tick, then the signature draws and the stamp "Pripravljeno" lands. The button opens the visitor's mail client with the same lines (`Label: value`, CRLF, UTF-8 percent-encoded, under 1800 characters, note shortened if needed). Service rows fire `pacom:preselect` (row 01 business, 02 stairs, 03 regular, 04 general, 05 home, 06 newbuild). Without JavaScript the send control is a plain `mailto:` anchor and the sheet is hidden (`@media (scripting: none)`).

## Where this differs from the brief
- **Team photo (sensitive).** The master prompt says to use `team-group-standing-1600.jpg`, but ASSETS.md and RESEARCH.md warn that the Dec 2024 group photos may show the late director. Neither group photo was copied into `src/assets/` or shown. The Team section instead uses `squeegee-glove-1024.jpg` (hand, glove, apron: no face, listed as unused in section 7), with its own alt text (`team.photoAlt`: describes what is visible, not "group photo") and caption `Ekipa Pacom`. Layout is photo 7 cols + heading 5 cols, then the voices, instead of a full-width 16:10 group photo. When the client picks a group photo (open question 6), replace `src/assets/team-detail.jpg`, `team.photoAlt` and the aspect ratio in `.team__figure .photo`.
- No Pacom director name, quote, memorial banner or the four forbidden files anywhere (grep below).
- Hero photo bleeds to the page edge only on phones/tablets; on desktop it ends at the container edge (a 1024 px file would be upscaled more than 1.5x if it bled). Hero h1 uses `--fs-display` (`clamp(2.25rem, 1rem + 3.4vw, 4rem)`, max 64px, per the headline size cap) so "dogovorimo," fits the 6-column text column without touching the sheet. Between 1024 and 1199 px the hero sheet is narrower (272 px) and the photo 4:3.
- Mobile bar: no `padding-bottom` on `body`. The bar hides while `#povprasevanje`, the footer or the platform `#naslednji-koraki` block is on screen (checked), so it never covers the end of the page and a blank strip under the dark footer is avoided.
- Perforation mask: the brief's gradient stack as written would not cut notches, so the notches are centred on the bottom edge (`circle at 6px 10px` in a 12x10 tile plus a body layer of `calc(100% - 10px)`). The drop shadow sits on the wrapper (`filter: drop-shadow`), because a mask also clips `box-shadow`. Falls back to a straight edge via `@supports`.
- `nav.mobile` ("Mobilna navigacija"), `nav.bar` ("Hitra dejanja"), `nav.menu` ("Meni") and `contact.facebookLabel` are extra content keys (aria labels and visible words that the copy deck did not list). The quiet contact-person line under the hero buttons reuses `contact.card.person` + `contact.person` (no new text).
- "15 dni" uses a non-breaking space inside the strings (proof strip, step 5, FAQ). `d.o.o.` is left with normal spaces.
- Nothing from `sync-schema`: no `ADMIN_URL` exists. `pnpm-lock.yaml` was updated by `pnpm install --offline` (package `@spletne-site/pacom`), committed with the scaffold.
- `max` values are rounded up from the deck (e.g. 560 for the Acer quote); every default is within its `max`.
- Copy: Section 5 is verbatim. Not changed: "Sem prefekcionist" in the Martina S. (Trebnje) quote (typo for "perfekcionist", but it is a verbatim customer quote, see the Slovenian list below). Only `team.photoAlt` differs (see team photo).
- `NextSteps` (platform) logs `could not read the preview status ... HTTP 404` and Next's dev badge shows "1 Issue" in dev because this slug does not exist in the control plane yet. Not site code, disappears once the preview is created in the admin.

## Verified facts used (source: RESEARCH.md)
Identity, address, phone, e-mail, matična and DDV, 6 services, method, payment terms, testimonials verbatim, 7 client logos.

## Company-stated or derived numbers (confirm before launch)
- "Od 1990" (registry 17.12.1990; their copy says "30 let").
- "850+" naročnikov: company's own claim since 2023 (footnote on the page says figures come from the company and public registers).
- "22" sodelavcev: Companywall 22.49 average (2025); partner note.
- "15 dni" payment: their FAQ.

## Open questions for the client
1. Who leads the company now? Do they want a remembrance line? (No director is named or quoted; no memorial banner on the preview.)
2. Is 051 421 837 / info@pacom.si the right contact, and is Sabina Pavlin (organizatorka dela) the right named person?
3. "Od leta 1990" or "več kot 30 let"?
4. Confirm "850+" and "22".
5. Permission to show the 7 client logos, the 3 testimonials with these attributions, and the 2 employee quotes with names.
6. Which team photo, and is everyone in it fine to be shown? (None is shown at the moment, see above.)
7. Vector logo; originals of the photos (2400 px+); a photo of the real delovni nalog.
8. Opening hours; service area beyond Dolenjska and Posavje.
9. Their step 5 "Skrb za vzdrževanje" has no stated content: we show "Pregled in podpis". OK?
10. Do they still offer ironing / home help and upholstery deep cleaning (old pages and photos suggest yes)? We list neither. (The service-row photos for 04 and 05 show an upholstery extractor and an ironing apron; the alt texts describe only what is visible.)
11. May the hospital reference ("čiste prostore bolnišnice") be named? It is not on the page.
12. Keep the Facebook link? Keep "Članica OOZ Novo mesto in BNI Situla"?
13. Two published employee photos in the service rows (blinds pole, corridor cupboard) show faces of staff members: confirm consent and that neither is the late director.

## Derived by us
Order of services; "Pregled in podpis" step name; "Pripravljeno" stamp; builder options (Dnevno/Večkrat tedensko/Tedensko/Mesečno/Po dogovoru) drawn from their forms; meta description; the squiggle used as a "signature" (a neutral scribble with no letters).

## Doubtful Slovenian for a native speaker
- Verbatim, not touched: "Sem prefekcionist" (Martina S.), "kvalitetni" (Acer), "izven delovnega časa" (copy deck; "zunaj" is the standard form), "Ključe nam lahko predate".
- "Kontaktna oseba" line in the hero is composed from existing contact labels, no new claims.

## Imagery
Client photos only (downloaded 2026-12-02 from pacom.si). Reference logos are third-party trademarks, preview only.
| Slot | File in `src/assets` | Source | Ratio shown | Replacement shot |
|---|---|---|---|---|
| Hero | `hero-scrubber.jpg` | scrubber-stairs-1024 | 3:2 (4:3 mobile) | the scrubber at 2400 px+ |
| Services 01-06 | `svc-business/stairs/regular/general/home/newbuild.jpg` | blinds-pole, corridor-cupboard, uniform-pole, upholstery-extractor, ironing-apron, window-squeegee | 1:1 frame, 3:2 on mobile | one 1:1 shot per service at 1400 px+ (office, stairwell, regular detail, general detail, home, new build) |
| Method | none (until the real delovni nalog photo exists) | | 4:5 | delovni nalog / vpisni list on a clipboard, hand with pen in frame |
| Team | `team-detail.jpg` | squeegee-glove-1024 | 3:2 | team in aprons, 2400 px+, everyone's consent, no photo that shows the late director |
| Closing band | `band-sponge.jpg` | soapy-window-sponge-1873 | cover, opacity .22 | n/a |
| References (7) | `ref-*.jpg` | references/ | 1:1 plates | n/a |
| Logo | `logo.png` | pacom-logo-300w | 52 px high (60 x 52) | vector logo |
| Favicon | `app/icon.png` | pacom-mascot-head-94 | 64 x 64 (94 px source, only downscaled) | vector logo |

## Flags
- Live site sits behind a bot-verification page; we audited the Internet Archive copy of 2026-05-14.
- Partner outreach: the company is in a leadership transition; keep the approach sober and unhurried.
- Favicon is a 64 px downscale of a 94 px mascot head (low-res source).
- Fonts: Young Serif and Schibsted Grotesk Variable (OFL-1.1), latin + latin-ext woff2 from Fontsource 5.3.0, self-hosted via `next/font/local` (not added as dependencies). Č Š Ž č š ž verified in both families with Chrome DevTools platform-font data.
- Tested in Chromium only (headless, Playwright). Perforation mask, `textLength` on the seal, `content: "x" / ""` and `scripting: none` were not checked in Firefox or Safari; each has a graceful fallback (straight edge, shorter seal text, quote mark read aloud, JS-gated controls stay visible).
- Not run: Lighthouse, axe/screen reader pass.

## QA evidence (run 2026-12-02)
- `pnpm --filter @spletne/cli spletne lint pacom`: `lint ok`.
- `pnpm typecheck`: clean. `pnpm build`: compiled, 4 pages, routes `/`, `/_not-found`, `/api/revalidate`, `/gate`, `/icon.png`.
- Content greps from section 8.1: forbidden-word grep returns only `controlPlaneUrl` (matches "eur" case-insensitively) and the allowed "najbolj ekonomično"; no ISO; placeholders grep returns only the allowed `placeholder` attribute and comments; no forbidden phone numbers or `pacomnm`; rendered HTML has no `lorem`, `TODO` or `href="#"`, one `<h1>`, `lang="sl"`, robots `noindex, nofollow, nocache`.
- Network: loading `/` at 360, 768, 1280, 1920 px makes zero requests to non-localhost origins; the only fetch/XHR after load is Next's own dev error overlay; clicking "Pošlji po e-pošti" fires only a `mailto:` navigation.
- Builder (Playwright, real browser): preselect from all six rows sets the right radio and moves focus to the first unanswered legend; keyboard-only (arrow keys on radios, Tab, Space) works; missing contact shows the `role="alert"` message; filled order produces `mailto:info@pacom.si?subject=…` whose body decodes to readable Slovenian with Č š ž intact (627 characters); a 3600-character note is cut so the URL is 1731 characters; no-JS context shows the plain `mailto:` anchor and no hidden reveal blocks.
- Layout: no horizontal scroll at 360, 768, 1024, 1280, 1536, 1920 (`scrollWidth == clientWidth`), and an element-level check (no header/main/footer element outside the viewport, logo scroll row excluded) found nothing at 360, 390, 768, 1024, 1280, 1536, 1920; sticky service frame only from 1024 px; mobile bar hidden at inquiry, footer and NextSteps, visible mid-page.
- Mobile menu: `aria-expanded`, focus stays inside, Esc closes and returns focus to the opener.
- Reduced motion: computed styles at first paint show stamp opacity .9, no animation, signature cover scaled to 0, ticks opaque.
- Contrast: every text/background pair and UI boundary checked with a script (all pass AA; lowest body-text pair 5.1:1; lowest UI pair 3.6:1 form border; closing band text >= 5.1:1 even against the worst case of a white photo pixel at .22).
- Touch targets: every link, button, summary, chip and field in the header, main and footer measured >= 44 x 44 px at 360 and 1280 px (the platform NextSteps links are not ours).
- Screenshots at 360, 768, 1024, 1280, 1536, 1920 px were taken outside the repo (`/tmp/claude-1000/pacom-shots/`).
