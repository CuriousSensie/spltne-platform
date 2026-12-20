# Bespoke preview for Čistilni servis Nace d.o.o.

Build a one-page site for `platform/sites/ciscenje-nace` on the locally assigned port 3313. Speak to managers of offices and apartment buildings in and around Kranj, and to homeowners arranging cleaning after works or asking about an existing stone surface. The visitor should identify the work they need, understand why an on-site visit matters to the price and be able to call the published number. The design should communicate the care of a conservation studio through Nace’s actual photo of the grinder working a stone landing.

Use the final Slovenian copy in [BRIEF.md § Končno besedilo](BRIEF.md#končno-besedilo) as the canonical content deck. Keep the approved briefs authoritative if the partner edits the copy. Every visible string including the section labels, picker labels, source credits, alternative text, missing-contact fallback and meta fields belongs in `src/content.ts` with English field names in the schema. Compose in formal Slovenian. Put the brand and labels in the editor together, and reuse the single display number, dial number, email and postal address where they appear across sections. Include the skip link and meaningful space around accented upper-case text.

## Source of truth

| Use | Evidence |
|---|---|
| Published service scope, regular frequencies, advance agreement and site visit for final price | [Nace company profile published by Povezujemo.si](https://povezujemo.si/cistilni-servis-nace-d-o-o/) |
| Confirmed registered seat in Britof and legal company name | [AJPES](https://www.ajpes.si/prs/rezultati.asp?status=1&maticna=3609766000&tip=1&MAXREC=10) |
| Published telephone 051 203 915 and email info@ciscenje-nace.si | [Nace company profile](https://povezujemo.si/cistilni-servis-nace-d-o-o/), [Bizi](https://www.bizi.si/CISTILNI-SERVIS-NACE-D-O-O/) |
| Original mark, grinder, cleaning head on upholstery, terrace while work is underway | [Logo](https://povezujemo.si/wp-content/uploads/2024/12/cistilniservisnacedoo15-1499081444.jpg), [Stone work](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-3-39.jpeg), [Upholstery](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-1-41.jpeg), [Terrace](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-2-40.jpeg) |
| Buyer framing and further attribution | [RESEARCH.md](RESEARCH.md), [POSITIONING.md](POSITIONING.md) |

Keep the public website placeholder out of navigation. Use the published address solely as the registered seat. Omit years, guarantees, price promises, hours, turnarounds, testimonials, brand or model of equipment and unconfirmed services. Publish no before/after, restoration outcome, attributed opinion, photo date, photo location or client identity. Keep the publisher’s watermark on all complete photos, including at 360px. Label literal crops in context with the original image shown whole. Show one readable, editable source credit per photographic composition.

## Signature sketches

### A. Brušenje od blizu

```text
┌─ Original mark ─────────────────────────────────── Call ───┐
│ Location                                                    │
│ Čiščenje prostorov.       Service promise + call            │
│ Brušenje kamna.                                             │
│ ╭───── Ink-purple photographic plate ─────────────────────╮ │
│ │  ╔══════════════════╗                          ╭────╮   │ │
│ │  ║ Full photo     ◉─╫──────────────────────────(zoom)   │ │
│ │  ║ Stone + machine  ║    Brušenje od blizu      ╰────╯   │ │
│ │  ║                  ║    [Brusilni kolut] [Sledi …]     │ │
│ │  ╚══════════════════╝    Literal detail description      │ │
│ │  Brušenje kamnite ploščadi          Vir fotografij       │ │
│ ╰─────────────────────────────────────────────────────────╯ │
└─────────────────────────────────────────────────────────────┘
```

One intact photo serves as the context for a round brass loupe enlarging either the grinder head or the marks on the landing. The circle repeats the real working path on the stone. The attraction is reading the marks on a real surface. The scene remains stable while a selection traces the relationship between small and large. Choose this. It gives proof of a distinctive service at the first stop in the page, works with one honest image and leaves room for Nace’s regular cleaning offer in the heading.

### B. Kontaktna kopija treh površin

```text
┌── Service statement ────────────────────────────────────────┐
│  [Kamen / Oblazinjenje / Zunanja površina]                  │
│  ████████████████████████████  Material                    │
│  ███████ one work photograph  What the photo shows        │
│  ▒▒▒▒▀ thumbnail ███ thumbnail ███ thumbnail               │
└─────────────────────────────────────────────────────────────┘
```

A film contact sheet draws from three published files. It has breadth and very legible content, but the memory of it is a generic gallery and the lower quality night photo must carry the same visual weight as the grinder. Its material contrast helps the smaller secondary evidence section.

### C. Ogled prostora

```text
┌── Static stone photo ──┐   ┌── Inspection sketch ──────────┐
│ Technician and floor  │   │       Vrsta dela             │
│                       │   │             │                │
│                       │   │ Površina ─ ( ) ─ Umazanija   │
└───────────────────────┘   └───────────────────────────────┘
```

A drawing calls out the three factors the company uses to determine price. It could work as an annotated hero but would imply the grinder photograph depicts a site inspection. Draw the factors as an abstract diagram in the separate visit section, where they answer a real buying question.

## Design vocabulary

Make the first fold an editorial spread with a lead above the photographic plate. Keep the image’s blue-grey hue as a natural foil to the warm paper materials. Let violet carry the viewing plate and the close. Use sharp leaf only for the call, selected marker or location accent. Use a small shadow only where a physical mount sits on a surface. The visual rhythm should have a distinct silhouette at each section break. Avoid a header of navigation links, interchangeable grids of cards, broad gradients behind headings, repetitive eyebrow labels or duplicate CTA sections. Use the outline of the grinder head and the arcs already in the landing as the graphic source throughout.

- Paper `#F6F0E6`, mineral buff `#DFD0BA`, ink purple `#291E3B`, sharp leaf `#A7E25D`, brass `#B59057`, warm muted `#574C5C`. Pale strokes are ornamental. Contrast-check foregrounds and all controls state by state.
- Font sources in `/tmp/spletne-trio/fonts/cormorant-garamond` and `/tmp/spletne-trio/fonts/dm-sans`. Use Latin and Latin Extended normal variable WOFF2 via `next/font/local`, each pair with its own OFL. Headline 700 at 40–64px. Secondary headings 700 at 32–40px. Minor headings up to 28px. DM Sans 16–18px line-height 1.5, labels 13–15px. Test all Slovenian glyphs. Main headline at 1280px should use two lines, or three under editing and reload.
- Comfortable measure 44–60 characters. Max inner width approximately 1200px, 24–52px wide-screen gutters, 18–22px mobile gutters. Section spacing 64–112px desktop and 44–68px compact. Use carefully aligned starts and ends, then let mounted images or ring graphics make one deliberate break in each composition.
- Use locally bundled documentary photography, CSS light texture from the real stone crop, measured rules, and geometric details. Photos have accurate alt strings. Illustrative CSS shapes are decorative and marked accordingly. No illustrations of Nace branding, staff, work outcomes or proprietary building plans. Use a single cleanly cropped version of the original logo in the header and a small icon from the artwork for the favicon.

## Composition and behavior

### Header and introduction

Use an eggshell bar with the white-backed original logo and a thin bottom line. The call control displays the actual number and has the same readable functional destination as the main green CTA. Use the space between them. At 1280px and up, give the heading roughly half the stage width and use the other half as an aligned compact introduction with one physical call button. Large negative space to its right is preferable to filler. On narrow screens order the area as locale, H1, intro paragraph, call, then photographic plate. Maintain a short lead so the visually active photograph begins early in the 390×844 view.

### Photographic plate

Place a 3:4 untrimmed photo up to 350px wide in the violet plate. Show the full lower-right watermark and the whole grinder assembly. Use a generous top/right negative region to make the circular 165–210px inset deliberately disproportionate to the annotation. Drape one large ghost ring behind the inset to tie left to right. The framing circle is a circle with a brass outer rim and inset hairline. It uses the same image source, enlarged around the point under inspection. Avoid an effect that changes the color or anything else about the photographed work to suggest treatment.

Start on the grinder head, approximately x=24%, y=42% of the original image. For the curved traces choose roughly x=65%, y=65% then tune to the real crop by eye. The photo coordinate system is the original 600×800 proportions, so markers and lens view should agree at all sizes. Inactive source marker can have a line or lower contrast. The active one is a distinct double ring with leaf center, connected or visually aligned to the loupe on wide views. Source markers can be decorative to give the explicit named controls all focus stops. Set the loupe as an aria-hidden crop because the intact photo and caption carry the details.

A pair of clearly styled `button` controls sets the viewed detail on tap, click or keyboard activation. Use `aria-pressed` in a labeled group, keeping Tab order native. Keep the chosen state unmistakable by fill, border and a shape difference. Render a polite status description. The image stays put while the crop pans or dissolves once per selection, around 300ms with easing; no idle animation or scroll-dependent content. With reduced motion the selected crop appears immediately. Guarantee no clipping or competing actions. On compact layouts place the controls and description above the intact photo. Mount the lens in the upper half of the photo and connect it to the selected point with a subtle rule. Keep the grinder clear and the change visible in the first mobile viewport. If overlaying, keep it off both the watermark and the physical subject. Below 440px give the two buttons width to wrap naturally without going under 44px high. Test portrait and landscape touch behavior using direct taps.

### Service scope and quote

Make a single physical planning sheet on mineral buff paper with a dark column header line. Each row maps a relevant venue to its ordinary service scope and recurrence or occasion. Keep the title and one clear sentence about the management agreement above the grid. The three venue rows sit together even on mobile, where each row reads as a title, scope and occasion. Attach a cream inset about the visit under the scope entries. State the published price factors in editable prose, give the caller a compact brief and place a real phone action beside it. This sheet is an explainer for the agreement and visit, with static scope, no estimates or input controls. Cut the brass ring partly off its edge and keep it away from text.

### Stone surfaces

Construct a sculptural inset workbench on purple ink with three clearly different kinds of stone surface. The floor specimen shows tile joints across a broad plane and two exposed edges. The window sill shows a short projecting slab beneath a glazed frame. The countertop shows a long polished edge on a supported cabinet. Give the top planes minute flecks and make the three models readable as drawn surfaces from their shadows and edges. One continuous set of fine, unnumbered measuring rules binds the plates. Use only a small grayscale texture from the original landing on the model planes. Below or alongside each model, state the corresponding published service. Place the editable illustration label above the workbench. On mobile, pair each model with its description in a compact row.

### Work images

Use a closer published view of the upholstery tool and the brighter timber photograph from the same profile. Use genuine cuts that retain both watermarks, separate their actual subjects and avoid suggesting outcomes, dates or a relationship between jobs. Under the first, describe the photograph and the upholstered cleaning service. Under the second, describe the terrace detail and the company’s offer for outdoor upkeep by arrangement. The one attribution line stays directly under both frames. Mobile uses consecutive compact documentary prints; no comparison labels or sliders.

### Contact and footer

Use a deep purple field. Across one edge show an oversized cropped ring with one lime line or pin as a visual echo of the grinder. The cream address card carries phone, email and the registered postal address. Use visual structure to make the action first, then the registered-address note. The street is informational. Rely on local decorative geometry and source-backed area text. At small widths keep the content in reading order and keep the full email visible without overflowing. Style the site footer as an integrated narrow base. Shared NextSteps remains in the platform layout after the site footer.

## Implementation

1. Wait for brief and prompt review and for the parent to provide the local-only scaffold and dependencies. Work only in `sites/ciscenje-nace`. Leave env, guard, content transport, gate, revalidation, shared NextSteps and tracking plumbing byte for byte. Retain `dynamic = "force-dynamic"`, `robots` noindex and Slovenian document language. Use the root layout for local font variables and leave the shared section last.
2. Import the named local assets from `src/assets`. Crop whitespace off the published logo while retaining the splash. Keep each source asset untouched in research. Bundle all client media and fonts, use known image sizes, native lazy loading out of the fold, only preload the lead work photo if appropriate. Use local CSS, browser primitives and static image imports. No embedded data collectors, forms, calendars, schedules, sitemap, third-party network requests or scripts.
3. Define the exact strings in BRIEF in `content.ts` with the normal `@spletne/content` helpers. Call `getContent()` as the page already does, group content by section, and pass narrow plain data into the interactive loupe only. Use stable typed keys for the two subjects and point positions. No editor-entered string is used as an asset path. Include a concise fallback for unavailable contact, e.g. »Podatki za stik trenutno niso na voljo.«, if both phone and email are empty. Omit links whose values are absent. Never show dead buttons or skeletons.
4. Use section components in `src/components/`, `src/styles/globals.css` with section-specific composition, and semantic landmarks. Mark `data-section` per section. CTA hrefs use `tel:+38651203915` and `mailto:info@ciscenje-nace.si` constructed from editable contact fields. Link labels and display values remain human-readable. Apply `data-track` to the principal call.
5. Keep one H1 and proper heading order, visible keyboard focus, 44px targets, and WCAG AA text contrast. Set responsive breakpoints when the layout needs them, especially while changing the plate and the paired evidence photos. Give the photo credit a legible caption colour. All page content besides the interactive loupe should read at first paint. Enforce type limits of 64/40/28px and 18px body, five sections under 1080px desktop and a total under 8640px.

## Verification and delivery

- Run from platform `pnpm --filter @spletne/cli spletne lint ciscenje-nace`, then from the site `pnpm typecheck` and `pnpm build`, then from platform `pnpm --filter @spletne/cli spletne check ciscenje-nace --port 3313`.
- Run at least two rounds of `pnpm --filter @spletne/cli spletne shots ciscenje-nace --port 3313`. Save each round from `.shots` into `/tmp/ciscenje-nace-round-N`, open each tile, and log each defect in HANDOFF before editing. Inspect 1920px, 1280px, 390px and the narrow 360px layout. Check the effect of 200% browser zoom on controls and copy. Capture both loupe states, keyboard focus, tap, and reduced motion. Confirm external requests, image attribution, CTA protocol, accents, absence of clipped text and valid unique landmarks.
- Write HANDOFF with visual rounds, exact command outputs, provenance and all final deviations, backups, MISSING, DEFAULT and CLAIM. Handoff to the orchestrator for an independent critic. Avoid commits, publishing, production access, schema registration and launch-related edits.
