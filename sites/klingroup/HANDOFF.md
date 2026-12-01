# Klingroup: preview handoff

Preview site (gated, noindex), Slovenian only. All visible text is in `src/content/*.ts` (assembled in `src/content.ts`, editable in the admin). Reference data is in `src/data/references.ts`, open jobs in `src/data/jobs.ts` (empty on purpose).

Run locally: `SITE_DEV_BYPASS=1` is already in `.env.local`; `pnpm dev` in this folder. Checks: `pnpm --filter @spletne/cli spletne lint klingroup`, `pnpm typecheck`, `pnpm build`.
Note: the platform `.gitignore` ignores `*.md`; use `git add -f` for this file.

## What is built
Home · Storitve (overview) · Dnevno čiščenje · Generalna čiščenja (anchored sub-offerings) · Reference (filter by area/place/sector, map ↔ list) · Kontakt (+ "ogled" form) · O nas · Zaposlitev (+ open application) · 404 · favicon / apple icon.
Home carries the visual system: stock architecture photography, a custom line-illustration family (drawn on the logo's single-stroke grid, animated on scroll), a dark map band with rays from the Ravne headquarters and a ticker of the 22 client names, a method line that draws while scrolling, CSS-only hero entrance.

## Where this differs from the brief (platform rules win)
| Brief | Preview |
|---|---|
| Form delivered to the client by e-mail, auto-reply | Form composes a `mailto:` to `contact.email` (no server post). `src/app/api/obrazec/route.ts` is written (validation, honeypot, in-memory rate limit, Resend, auto-reply, CV attachment) but returns 404 until `SITE_FORM_DELIVERY=live`. |
| Privacy-friendly analytics | `src/lib/track.ts` is a no-op (`ogled_submit`, `apply_submit`, `tel_click`, `mail_click`); nothing is loaded. |
| Sitemap, OG images, indexable | Not wired (noindex per platform). Favicon/app icon ship. |
| CV upload | Field is hidden until delivery is live (a mailto cannot carry attachments). |
| One dark band | Dark sections: photo band, map band, final CTA + footer (chosen for the visual upgrade you asked for). |
| Brief §6/§7 missing | Targets assumed: Lighthouse mobile ≥95 / 100 / ≥95 / ≥95, axe 0 serious. |

## Live site vs brief (re-crawled 26 Nov 2026)
Matches §2 on every point checked (22 references with addresses, harashop mailto, "Gozdraska", "GENARALNA", "delovno mest()", © 2024, COVID photo, empty `<title>`s, og:locale en_US). Extras on the live home page: "dolga tradicija poslovanja" (used, no year) and the Dnevno čiščenje blurb. Logo is a 200×157 JPG: graphite `#3c3c38`, sage `#aac1a7`.

## Open questions for the client
1. **Form recipient.** Live "email" link points to `info@harashop.com` (never used). Forms currently go to the displayed `lea.klingroup@gmail.com`: confirm, and consider a domain address.
2. Legal name **KLIN GROUP, d.o.o.** (business-registry listing) vs brand Klingroup: confirm with AJPES; used in footer and contact.
3. Opening hours, registration and VAT numbers, social profiles: none shown.
4. Director title: live says "Direktor" for Lea Koren Rednak. "Direktor" or "direktorica"? Photo and quote slots exist (`about.directorQuote`, hidden while empty).
5. Logo as vector (SVG/AI). `LogoMark.tsx` is our redraw of the JPG.
6. "Za zaposlene" links to `https://www.klingroup.si:2096/` (webmail on an odd public port): keep it public?
7. Partner logos on the old home page (ARCO, Ghibli Wirbel, FALPI): what to call them (supplier/partner)? Strip is built and hidden (`about.partnersTitle` empty).
8. Reference details: no location for Vavukan, Engrotuš, Habit; no street for Agencija za varovanje prometa. No logos shown. Permission for logos/PDF list? (`referencesPage.pdfUrl` hides the button while empty.)
9. Is "več kot 30 zaposlenih" still correct? Any references in Prekmurje? (none in the list.)
10. Confirm/replace the assumed method steps, "typically included" lists, FAQ wording and the generic "what we expect" list on Zaposlitev.
11. Do they publish vacancies? Add to `src/data/jobs.ts`.

## Derived by us, needs client confirmation
Regions (Koroška / Štajerska / Drugje; Velenje counted as Štajerska) and sector tags on the reference list (`javno`: 4, `izobrazevanje`: 2, `pisarne`: 3, `industrija`: 1, `trgovina`: 1, others untagged). City coordinates are public geographic data (town level, not the street).

## Imagery
All photos are Unsplash stock (Unsplash License: free for commercial use, no attribution required; downloaded 26 Nov 2026; photographer names were not captured). None show Klingroup's work, and `lobby.jpg` looks like a 3D render. Replace with the client's own, in this order of impact:
| Slot | Ratio | Shot |
|---|---|---|
| Hero (`HeroArt`) | 4:5.2 | Crew member on a cleaned stairwell/entrance, daylight (faces only with consent) |
| Manifesto, About | 4:5 | Stairwell with railing after cleaning |
| Full-bleed band | ~16:9 (wide) | Building exterior/entrance in the Koroška region or the Ravne base |
| Service rows, service pages | 4:3 | Equipment close-up (extractor, floor machine); high-reach window work; floor with protective coat; carpet/upholstery deep clean |
| Audience tiles | 4:5 | Stairwell, office, school corridor, commercial premises (real client sites, with permission) |
| Careers | 16:10, 4:5 | Team in uniform |
Swap in `src/lib/images.ts` + `src/assets/`; alt texts are in content `media`.

| File (`src/assets/`) | Unsplash ID (`unsplash.com/photos/<id>`) |
|---|---|
| stair-skylight | nyvOrbNgRlc |
| stair-glass | 2l2EslhTaOM |
| school-hall | yRqSdeq9_gg |
| parquet-light | qfY3j-32uMI |
| glass-facade | Rcsa_Rg77Tc (man-cleaning-white-building; resized to 2000px) |
| glass-corner | twYDU18G_Nk |
| glass-entrance | ecsdmLX6dYs |
| lobby | 713E0LsFGz0 |
| office | pYlBAu3de0w |
| textile | We1XttiqdyI |

## Fact trace (every claim → source)
Family company, long tradition, 30+ employees, Koroška/Štajerska/Prekmurje, values (expertise, personal approach, punctuality, reliability, prompt response), staff development / economic and social security / jobs for the most vulnerable, "dober čistilni servis…": live home + /o-nas/. Services and sub-offerings, protection of documents and property, work at height, protective coatings, regular renewal of equipment, "time that does not disturb work": live service pages. Free site visit and exact quote after it: live home. 22 references and addresses: live /reference/ (count computed from data). Contact: live /kontakt/ (Gozdarska corrected from "Gozdraska" per map query and registry). No founding year, certification, price, hours, testimonial or response time is stated anywhere.

## Needs a native speaker / lawyer
All Slovenian copy was written without a native review (formal "vi"; check diacritics, plurals such as "Prikazani naročniki: N", "Direktor"). No terms or privacy/cookies pages are in the preview (removed 2026-11-30: we do not write legal text under the client's name). They are added later with the client; the form consent lines then link to the privacy page again.

## QA (local production build, gate removed in a throw-away copy; the Playwright/axe/Lighthouse scripts were not kept)
- `spletne lint klingroup`: ok. `pnpm typecheck`: ok. `pnpm build`: ok (16 routes).
- Source and built HTML grep for lorem/TODO/placeholder/xx/`#"`/about:blank/harashop/Gozdraska/GENARALNA/`mest()`: 0 hits. No `href="#"`, no unnamed buttons, one `h1` per page. Every internal link and anchor resolves (the only flagged items were the 404 page's own anchors, which return its intentional 404 status).
- Contact facts verified in built HTML: Gozdarska pot 16, 2390 Ravne na Koroškem, 041 340 863 / `tel:+38641340863`, `lea.klingroup@gmail.com`. Recipient is read from content only. Reference count `22` equals the data file.
- axe-core (wcag2a/aa/21a/21aa + best-practice): **0 violations on all 11 routes**. No horizontal overflow at 360/390/768/1024/1280/1536/1920.
- Lighthouse 12, mobile, simulated throttling, local server: Home 90 / 100 / 100 / 63; Kontakt 93 / 100 / 100 / 91; Reference 94 / 100 / 100 / 90; Zaposlitev 92 / 100 / 100 / 91 (performance / accessibility / best practices / SEO). **Performance ≥95 was not reached** (LCP 2.3–3.4 s; fonts subset to Slovenian glyphs, hero entrance is CSS-only). SEO is capped by the intentional `noindex` (`is-crawlable`); Home also loses points for it only.
- Forms (Playwright, 14 checks, all pass): inline errors, summary receives focus, step flow, mailto notice, no-JS fallback (both steps visible, posts to mailto), honeypot present, `/api/obrazec` 404 in preview; with `SITE_FORM_DELIVERY=live`: honeypot ignored, invalid → 422, rate limit → 429.
- Keyboard: skip link first, visible focus, mobile menu traps focus and Escape restores it, map pins are links with names and open the tooltip on focus; reduced-motion and no-JS show all content.
- **Not verified:** real e-mail delivery (no Resend key; both forms are mailto in the preview), iOS Safari, Firefox, a screen reader pass (only axe and keyboard).

## Go-live checklist
1. Confirm recipient; set `SITE_FORM_DELIVERY=live`, `RESEND_API_KEY`, `FORM_FROM` (verified domain), test both forms and the auto-reply (the reply goes to a user-typed address; the rate limit is per server instance, add Turnstile or an edge rule).
2. Replace stock photos and the logo; fill director quote, partners, PDF, jobs if available.
3. Terms and privacy pages supplied by the client (or their lawyer); native proofreading.
4. Drop noindex, add sitemap/robots, OG image (art not prepared yet), canonical host; redirect old WordPress URLs if any differ (paths kept: `/o-nas/`, `/reference/`, `/dnevno-ciscenje/`, `/generalna-ciscenja/`, `/zaposlitev/`, `/kontakt/`).
5. Cookieless analytics in `track.ts` (`NEXT_PUBLIC_TRACKING_ENABLED=1`).
6. Platform: `spletne sync-schema klingroup` (needs `ADMIN_URL`/`ADMIN_API_KEY`, not run), Vercel project + firewall, `*` CNAME, "Set password" in the admin.
