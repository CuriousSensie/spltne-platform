# HANDOFF: Čistilni servis Kristina (slug `kristina`)

Built from `BRIEF.md` (no partner edits received, so the brief as written). Not committed, not synced (`sync-schema` needs admin credentials).

## What is on the page (6 sections, order)
1. **hero**: eyebrow "od 2008", h1 "Čisto po vašem urniku. Vaših predalov ne odpiramo.", call + mailto buttons, three fact tiles (2008 · 1-7x na teden · družinsko). Right: drawn drop (the logo shape) of tiles that a squeegee wipes clean once on load.
2. **week** (wow, "Vaš teden s Kristino"): see below.
3. **general** ("Enkratno in generalno"): two cards, after building/craft work; glass, blinds, machine cleaning with coatings.
4. **why** ("Vaš prostor, vaša pravila."): the privacy rule as a pink door hanger + three "Namesto ..." rows (doing it yourself, hiring a cleaner, an unknown number).
5. **where** ("Doma v Mariboru"): Maribor and surroundings, four fact tiles (since 2008, address, hours, family).
6. **contact**: tel + mailto (subject and body prefilled with the firm's own inquiry fields), address. No form.
Header = logo + call button. Footer = logo, company line, tel, e-mail. NextSteps untouched.

## Wow component: "Vaš teden s Kristino" (`src/components/Week.tsx`, client component)
Tabs Pisarna / Stopnišče / Dom (keyboard arrows work), five frequency buttons (vsak dan, 2x/1x na teden, 2x/1x na mesec), a 4-week x Pon-Sob calendar whose tiles fill with the logo drop, a visit counter, and the space's own tasks that tick one after another, plus the privacy line. Buttons only, no form, nothing stored. Own schema `week` in `content.ts`; the five frequency labels are named fields because the pattern behind each is fixed in code. Reduced motion: no animation.

## Design system "Ploščica"
Cyan `#0096c7` (logo) + deep teal ink `#052c3b` + tile white + print-magenta accent `#ff5d7e`; Gabarito + Source Serif 4 (OFL, self-hosted in `src/fonts`); tile grid and one square corner on every tile/card/button; hard offset shadows; diagonal squeegee edge around the dark band. Fonts were not in any other site or `node_modules`, so I fetched the two OFL variable woff2 sets with `npm pack @fontsource-variable/...` into a scratch folder and copied the files (no install, lockfile untouched).

## MISSING (kept off the page)
Current prices and units (old site: "od 1,50 €/m2", "od 8,50 €/h", dated 2021, two conflicting lists; copy says only "cena glede na površino in pogostost"); real photos (work, team, van, equipment); testimonials; named references; certificates/insurance; Facebook/Instagram; Google review count and text; headcount and who cleans; cover for illness; service area beyond "Maribor in bližja okolica"; response time; Sunday/holiday service; vector logo; brand colours beyond the blue; role of "Kristina" in the name (not named on the page).

## DEFAULT
- Office task list reuses the firm's home-cleaning wording (sanitarije, prah, tla, kuhinjski elementi): their site gives no office list. Confirm.
- Calendar days (Tor+Pet, Čet, Sre, Pet) are an illustrative pattern; the page says so ("Primer razporeda"). Calendar shows Pon-Sob only (their hours), so "vsak dan" ticks six days; confirm Sunday.
- "Namesto" rows are my reasoning about alternatives, not company facts (no claims of cover or response time).
- Mail template fields (prostor, površina, pogostost) come from their old inquiry form.

## Company CLAIMS to confirm (from servis-kristina.si, 2021 texts)
Družinsko podjetje; "manjše družinsko podjetje iz Maribora, znano po osebnem pristopu in prilagodljivosti"; "temeljito, diskretno in hitro"; privacy rule "ne odpiramo vaših predalov, elementov in omar" and "dokumente in lastnino skrbimo z veliko odgovornostjo"; work at times that do not disturb; "po dogovoru 1-7x/teden"; frequency and time agreed together; Pon-sob 9.00-19.00; "Maribor in bližja okolica"; "kakovostna čistila in pripomočki priznanih proizvajalcev"; services lists (stopnišča, steklo, vhod; poslovni, trgovski, zdravstveni prostori; stanovanja in hiše; generalna po gradnji/obrti, strojna s premazi, žaluzije).
VERIFIED: registered 27. 6. 2008 (Bizi), address, phone, e-mail. NOT used: the 2021 counters (13 let, 57 strank, 7 let), "5,0" Google rating.

## Images
No stock and no AI images; hero and wow are drawn SVG/CSS. Logo: the firm's 1000x500 raster, made transparent (white removed using its single colour, cropped to its bounds) at `src/assets/logo.png`; footer shows it inverted to white by CSS. Low resolution (about 870 px wide), fine at the 110 px used. **No SVG redraw**: the wordmark is a custom rounded grotesque and a redraw would not be faithful, so ask the owner for a vector. Favicon `src/app/icon.png` is the firm's 512 px drop icon (white background).

## Differences from the brief
None in structure. Brief said hero fact tiles hold a "big" figure; limited to 18 px by the type cap, so they are small tiles.

## Notes
- Dev shows a "1 Issue" badge: `[next-steps] ... HTTP 404`, because the local `kristina` record does not exist in the control plane yet. Not from site code; the page renders.
- Mobile 390: horizontal scroll checked (none); page 7.7 screens.

## Real check output
- `spletne lint kristina`: `lint ok`
- `pnpm typecheck`: clean. `pnpm build`: compiled, routes `/`, `/gate`, `/api/revalidate`, `/icon.png`.
- `spletne check kristina --port 3297`:
```
INFO  page-height: 3.6 screens at 1920px (3929px).
INFO  page-height-mobile: 7.7 screens at 390px.
check ok
```
- Section heights measured by me (px, incl. diagonal overlap): at 1280 hero 696, week 994, general 581, why 730, where 441, contact 394; at 1920 week 981 (others identical).
- Looked at 1920, 1280 and 390 screenshots (Playwright), including a clicked tab/frequency state.
