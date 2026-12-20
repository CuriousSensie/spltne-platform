# PROSIJAJ — master prompt

## Deliverable

Build a bespoke, single-route Slovenian site in `platform/sites/prosijaj`. Use the approved gate documents `BRIEF.md`, `RESEARCH.md` and `POSITIONING.md`. The page leads with the surfaces that matter when a building needs exterior care and keeps detailed commercial scope prominent. It feels like an architectural campaign for a local expert, with highly legible task and contact information. The local dev port is 3311.

The primary buyer is a homeowner or building manager with visibly dirty or exposed surfaces, concerned with material, access, scope and whether to clean or refinish. Another primary buyer is an office or institution manager agreeing a practical commercial scope. Household maintenance and post-building cleans earn a shorter place on the page. The page's job is to turn one of those needs into an informed phone call or email.

## Source hierarchy and copy contract

1. Use the final Slovenian copy in [BRIEF.md](BRIEF.md#final-slovenian-copy-and-source-notes) exactly as approved and preserve quote bylines and ellipses. Put it into `src/content.ts` as editable defaults through `@spletne/content`. Include aria labels, brand alt, photo descriptions and captions, the email and phone labels, footer, skip link, and meta title and description. Use English admin labels. Build one phone destination editable as `+38640986246` and display it as `040 986 246`. Keep `info@pro-sijaj.si` and the Kranj address editable as separate values. Semantic HTML has lang sl.
2. Check claim wording against the source notes in the brief. Roof/facade care and roof coatings come from [roof and facade](https://www.pro-sijaj.si/storitve/ciscenje-streh-in-fasad/). The wood-specific service detail comes from [wood protection](https://www.pro-sijaj.si/storitve/impregnacija-in-zascita-lesenih-povrsin/). Hard exterior surfaces come from [outdoors](https://www.pro-sijaj.si/storitve/ciscenje-zunanjih-povrsin/).
3. Commercial work and the four task lists come from [business cleaning](https://www.pro-sijaj.si/storitve/ciscenje-poslovnih-prostorov/) and its daily, weekly, monthly and general links. The bands describe scope by the company's real cadence and are never schedule controls. Keep three interiors distinct using the matching glass, pre-move, and home-cleaning service pages listed in the brief.
4. Evidence is company-published. Tone and Jože are the named facade and wood voices on [Mnenja strank](https://www.pro-sijaj.si/mnenja-strank/). Three commercial statements and the six logo references come from [Reference](https://www.pro-sijaj.si/reference/). The imagery does not substantiate a quote or imply a particular job. Reference photos or logo rights require company confirmation before public use. The address and company name match the [registered entity](https://www.bizi.si/PROSIJAJ-D-O-O/maticno-podjetje/).
5. Unknowns stay out of the page. These include prices, official coverage radius, certs, claim of how long treatment lasts, how many clients, any work-at-height equipment or process guarantee, savings amounts, insurance, opening hours, anonymous reviews and estimated company age. The default inquiry guidance asks for material/surface, size, place and access. No invented service methods. Log both sources and gaps in HANDOFF.

## Art direction and layout tokens

- Set `--ocean: #122b70`, `--ink: #112344`, `--cyan: #16c1f3`, `--slate: #4b5d76`, `--paper: #f8f8f4`, `--teak: #d38854`. Derive near-white blue and modest line colours as needed for boundaries. Use ink for text on cyan. Ocean and ink backgrounds use paper text. Cyan can label a dark surface and is never used as small text on white. Warm tones are sparsely used for timber and continuous edges, preserving a strong graphic two-colour read.
- Display type is Syne around 680–750 with tight tracking and a short generous line. Body is Manrope 400–700, 16–18px with line heights 1.5–1.65. H1 42–64 depending on available width, h2 29–40, h3 20–28. A hero line may be explicitly styled through a balanced two-part title field. Utility text 13–16px, enough size to read every caption on touch. Use local Latin + Latin Extended font subsets for both, with correct fallback order and both licenses retained. No runtime external request.
- Use 4px base rhythm and measured insets, usually 20px at 360–640, 36px at medium widths and 56–72px desktop. Wrap normal section contents at about 1320px. Use full-bleed exterior art and full width backgrounds where specified. Approximate block spans on desktop from top as 820 + 630 + 560 + 460 + 500 px. Tighten if closer spacing helps the flow. Keep the page well within max caps.
- Recur with registration marks: a cyan point and fine horizontal leader on the study, a matching corner tab on the commercial pane, and Kranj's ring on the map. Use long slanted joins sparingly like edges of glass. Unify borders with 0–4px radii. No arbitrary flash, credibility badge, wallpaper behind the detail text, or giant droplet mascot.
- Any intentional visual movement occurs in response to a choice. Bring the active point and detail into alignment with short state emphasis or reveal, around 180–230 ms. No scroll-triggered display requirements. Respect reduced motion globally.

## Page structure, section by section

### Header

Paper on desktop for a small editorial masthead separating chrome from the large ocean study, or navy if the logo retains high legibility over that specific ground. Use the original transparent `logo.png` at a readable size. Display only home-logo and one direct phone action, no menus. Link target is at least 44px high. Hide a redundant visible call verb on very narrow widths only if the number and accessible action name survive. The skip link goes outside the header to `#main` and is visibly focused. Make the favicon from the original cyan droplet in the O.

### Hero and exterior study

Create a single seamless dark stage. Offset the text pane into the deep left margin, with the study filling most of the composition to the right. The painterly 1536×1024 image has blue sky in the upper left, a broad dark roof down to the centre, white roughcast at mid-low centre, orange vertical teak on the right and pavers across the foot. Keep each material under its actual pin regardless of viewport. The illustration credit is a small but clear overlaid or in-flow label, with an opaque backing wherever it crosses the artwork. Scale the plate using the real 3:2 ratio through desktop and mobile. If it crops, anchor the controls in the image’s own coordinate frame and test alignment visually at each breakpoint.

Write headline and offer in the wrap. The preferred visible reading is “Zunaj in znotraj,” then “od strehe do tal.” The full h1 remains one semantic headline. The call action is cyan. The stage may expand to the right edge of the viewport even when its left column aligns with the rest of the page. Avoid an image bordered into a card, lifts or instruments, any suggestion of a diagram about height, or a printed illustrative representation of completed work.

Build one keyboard-accessible group for Streha, Fasada, Les, Tlakovci. On desktop labels attach directly to registered image points, around x60 y22, x52 y64, x82 y56, x53 y92 in artwork percentage coordinates. Exact positions are made against the image and can adjust just enough to prevent overlaps. Give the hit areas opaque legal text colours, a clear active paint and an outline offset. On smaller widths place the helper directly above the study and preserve the actual pins at their material coordinates. Targets remain at least 44px. One group should be reachable at each width. Single selected tab with focus controls, arrow keys and Home/End if using ARIA tabs. A native button group using `aria-pressed` and straight tab order is also viable when controls follow their visual order. Use stable semantic surface keys. Any state marked inactive is not read by assistive technology. Default state is Fasada.

Extend the dark stage below the illustration into two aligned columns. Separate the primary cleaning scope from additional protection or adjacent surfaces, then place an exact client excerpt where available. Crop the corresponding material from the same hero artwork into a compact mounted sample and label it “Detajl ilustracije”. The art and copy share a strongly aligned edge for all four selections, including the two states without a quote. On mobile show scope and material crop in that order. Keep the tab focus and page position when a selection changes. Before hydration the initial facade scope and phone action are available.

### Commercial cleaning

Use a paper break. Frame Erpo’s company-published account of how the team fits the office’s existing schedule in a bright cyan panel. The fold groups practical scope and trust without dependence on anonymous stock scenery. Place the four linked scope bands to the right on wide screens. At narrow widths stack each cadence term above its full task description to avoid a cramped label column. Keep every scope visible on initial render.

### Glazing and other interior work

Use a slate field with a large 3:2 illustration of fictional glazing. Annotate the frame and visible construction residue using HTML labels. Keep the drawing explicitly labelled, and frame the verified post-construction treatment and Vrtci Medvode quotation in a separate dark textual panel. Follow with the two shorter published scopes for pre-move and household cleaning.

### Reference evidence

Pair the published Vrtci Škofja Loka account with six company-published reference marks in an equal-cell ledger. Preserve intrinsic proportions and adjust visual widths to balance slender and square mark shapes. Load all six eagerly so narrow captures and real visits retain them. Include the source note and omit empty optional quotes or logos.

### Contact and footer

Draw a diagram of the region that suggests landscape through differing field shapes or topographic outlines, with Kranj north-west of Ljubljana, connected as the two included areas. Mark one place as the sedež. It is schematic, carries an explicit caption, and uses local CSS geometry or a small drawing, with text overlaid in HTML. Do not fetch maps or approximate a service boundary, travel times or precise distance. The map graphic anchors the left or broad half. On desktop integrate the CTA and info on a vertically structured contact rail. On mobile show brief intro and immediately actionable links, then the appropriately sized map and address. Keep the same logical reading order on both. Tel and mailto use direct destinations with no forms. Footer shows registered name, with shared NextSteps rendered afterward per platform.

## Asset routing and provenance

| Source | Treatment |
|---|---|
| `research/assets/logo.png` | Exact transparent wordmark imported through `src/assets/`. Derive a small favicon from its own O droplet. |
| `/tmp/spletne-trio/prosijaj-exterior.png` and `/tmp/spletne-trio/prosijaj-prompt.txt` | Newly generated and visibly labelled illustrative exterior only. Preserve full frame on converting to WebP. Use static import and `next/image`. The specific request and asset provenance go into HANDOFF. |
| `material-roof.webp`, `material-facade.webp`, `material-timber.webp`, `material-paving.webp` | Crops of the same generated exterior study, openly labelled as detail illustration. No implied job. |
| `glazing.webp` | Newly generated, labelled “Ilustracija stekla in okvirjev”. Shows fictional architectural glazing and is visually separated from the nursery quotation. Source `/tmp/spletne-trio/prosijaj-glazing.png`. |
| `erpo-BARVNI-1.png`, `iskraemeco-BARVNI.png`, `kibuba-BARVNI.png`, `alpetour-BARVNI.png`, `vanden-BARVNI.png`, `domsistemi-BARVNI.png` | Original reference marks published by PROSIJAJ on neutral white, with descriptive alt and source note. |
| Local supplied Syne and Manrope WOFF2 subsets | Copy Latin + Latin Extended files and OFL notices only. |
| Contact diagram | Author geometry locally. Kranj/Ljubljana approximate orientation as a schematic. |

## Implementation and verification

- Work in the scaffold after delegated setup clears the gate. Check AGENTS before edits. Read the local Next.js 16 guidance for image props, local fonts, client component boundary, app metadata and file-based icon. Preserve proxy, gate, revalidate route, env and content transport, NextSteps modules byte-for-byte. Preserve root layout's dynamic, Slovenian document and metadata safety. Use `await getContent()` and render the shared `NextSteps` exactly once after footer.
- Organize through one server page importing section components. Keep state and keyboard logic in an isolated exterior explorer. CSS falls into normal structural and state styles for the tactile planes, with responsive media queries. Prefer simple stable keys whose names live in content. Empty optional text gets an omitted piece or fallback with contact, never placeholder punctuation. Use app favicon. Keep local only.
- Use one h1, named sections under main with `data-section`, visible focus, a skip link, proper headings and landmark order. No client forms, scheduling, external requests, external services, legal links, tracking changes, tokens, commits, staging, shared workspace changes, schema writes, or deploy. Buttons/taps are 44px+ and suitable for smaller hands.
- Run `pnpm --filter @spletne/cli spletne lint prosijaj` from platform, then `pnpm typecheck` and `pnpm build` from site, then `pnpm --filter @spletne/cli spletne check prosijaj --port 3311` from platform. At least two screenshot rounds with `spletne shots prosijaj --port 3311`. Capture and inspect every tile at desktop and mobile. Copy each run to `/tmp/prosijaj-round-N`, report it and list defects per tile in HANDOFF before changing design, then repeat. Check 1920 and 1280 views as well as 360/390. Verify image alignment and target sizes, keyboard navigation and focus, pointer and touch activation, reduced motion, all four scopes, and direct phone/email destinations. Report output and hand off the shots to the orchestrator for fresh critic review.
