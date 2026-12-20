# Servokom · local preview handoff

## Visual review · round 1 before corrections

Ran the CLI shots command and archived /tmp/servokom-round-1. Inspected the full pages and all individual PNGs in view_image.

| Image | Review and action |
|---|---|
| desktop-full | The oval crosses the window copy. The repeated three-way alignment in the middle deserves more contrast. Shift the oval and give the material details a more distinctive scale. |
| desktop-01 | Pad traces sit behind the machine, out of register. Several annotation dots float in air. Replace fixed-offset leaders with true drawing coordinates, register the disc and keep the whole handle visible. |
| desktop-02 | The narrow line behind the window headline distracts. Move left and fade. |
| desktop-03 | B covers a fixture rather than locating machinery. Adjust the point and leader. |
| desktop-04 | The paper bookmark breaks at the top of the spine. The contact slip covers most of the original leaf art. Align spine, slip and backdrop. |
| desktop-05 | Footer fits but the short link barely has a line of target area. Expand. |
| mobile-full | Coating explanation lands beyond the first viewport. Tighten less useful gaps, preserve target sizes. |
| mobile-01 | Title accents too close to the previous line. Header actions close to the edges. Dots behind lead are dense. Give copy a quieter background and adjust header inset. |
| mobile-02 | The lower blind and action read together well. The decorative curl near the sill touches the corner. Shift it out slightly. |
| mobile-03 | Marks in the small diagram interrupt the linework. Move B in particular. |
| mobile-04 | The miniature textile weave looks mechanical. Increase sample scale slightly and refine the pattern. |
| mobile-05 | Leaves soft at phone size. Sharpen using original image source rather than a phone-sized image enlarged to fill the tall stage. |
| mobile-06 | Link vertically centered, but increase touch height. Registered name fits on two lines. |

## Visual review · round 2 before corrections

Archived /tmp/servokom-round-2. Reviewed both full pages and each tile in view_image.

| Image | Review and action |
|---|---|
| desktop-full | All six sections have their own visual anchors. Machine is now correctly seated and the technical labels point to real edges. The ink figure in the hall needs one more correction. |
| desktop-01 | Header and body balance well. Allow a few extra pixels above the last line of the primary heading. The rinse view, checked separately, is sparse near the top. |
| desktop-02 | No copy overlap. Window sweep remains clear. |
| desktop-03 | The C leader inherited a relative coordinate after moving B. Replace all relative starts with absolute ones. |
| desktop-04 | Shelf bookmark lines up with the page. Ripple background visible. |
| desktop-05 | Link 50px and no clipped copy. |
| mobile-full | No horizontal clipping. Content order works on the small screen. |
| mobile-01 | The last line of the active description is right on the fold. Recover a few pixels from the diagram and gap. |
| mobile-02 | Window image, action and copy stay together. |
| mobile-03 | Same C line issue as desktop. |
| mobile-04 | Dial detail visible. Captions fit and are consistently spaced. |
| mobile-05 | Contact slip visible in full. Leaves have detail again. |
| mobile-06 | Footer comfortable without extra wrapping. |

Extra responsive pass at 360, 768, 1024, 1280 and 1920. Desktop and phone cards fit. The 768px registration text wraps after decorative dot. Tighten that row at tablet widths. Allow photograph to load before full-page capture in extra checks.

## Visual review · round 3

Archived /tmp/servokom-round-3. Inspected all 13 PNGs in view_image, plus 1280 and 1920 full-page Chromium captures. The final shot at 390×844 includes the full opening diagram, the four buttons and their active explanation.

| Image | Result |
|---|---|
| desktop-full | Six distinct illustrated sections in order, phone, email and contact download visible. |
| desktop-01 | Clear diacritics, leads tied to machine, coating and base. |
| desktop-02 | Window hardware and lift control read cleanly. |
| desktop-03 | C connected to floor. No stray leader. |
| desktop-04 | Legible reference details and preserved original leaf texture. |
| desktop-05 | Registered name and return link contained. |
| mobile-full | Illustrations and actions appear next to their descriptions. No clipped body content. |
| mobile-01 | 2×2 controls and entire description fit. |
| mobile-02 | Slats and cord stay within window stage. |
| mobile-03 | Floor marker now connected inside diagram. All legend items readable. |
| mobile-04 | Three different textures and dates remain sharp at 390. |
| mobile-05 | Address and three actions fit. |
| mobile-06 | Full company name and return action fit. |

## Status and scope

Local design passed two independent visual reviews. No staging, commit, deployment, database operation or schema sync. Shared preview gate, NextSteps and tracking remain in place. The new editor groups avoid collisions with old text. The single Slovenian page comprises the cutaway, working blinds, production panorama, close-ups, illustrated reference and downloadable contact.

The signature starts with two separated coatings over linoleum. Four buttons select a partially stripped layer, rinse with droplets, exploded layers or the assembled polished surface. The illustration exaggerates coating thickness for clarity. The generic “Prerez tal” caption in the brief became part of the image description, leaving three direct labels. Actual methods appear next to their applicable floor materials. No extra booking interface or enquiry process.

## Evidence, claims and omissions

- VERIFIED · [Contact](https://servokom.si/kontakt/) and registry sources in RESEARCH.md establish the address, registration in 2008 and contact channels. [2020 programme p. 16](https://www.knjiznica-skofjaloka.si/wp-content/uploads/2020/04/Program-dela-KIT-2020.pdf#page=16) and [2024 programme p. 17](https://www.knjiznica-skofjaloka.si/wp-content/uploads/2024/03/Program-dela-in-povzetek-FN-2024.pdf#page=17) identify Servokom for cleaning at Žiri. No current contract or specific work at that facility inferred.
- CLAIM · Company's own service descriptions, confirm before publication. [Storitve](https://servokom.si/storitve/) §§1–5 and 7–10 include protective coating, glazing, blinds, industrial cleaning, light fittings and the material-specific options. 2–3 layers only on PVC, linoleum and vinifleks.
- DEFAULT · Caller preparation suggestions for place, size and use date. No estimates or operational commitments.
- MISSING · original work imagery, official social profiles, customer quotes, service area beyond Žiri, hours, rates, lead times, guarantees and current certification. Keep the historical Excellent SME business distinction off the page. Confirm that the company wants this dated library mention before publication.
- The actual company logo and app icon come from research/assets. Big Shoulders and Public Sans include local Latin and Latin Extended subsets with licenses. The original site decoration bg-top.jpg is treated as stock, replace when real photos exist. The illustrations represent services. No claim that this machine, factory, library books or window belong to Servokom.
- Built-in image generation supplied the unbranded polisher, optimized for src/assets/stroj.webp. The remaining drawings are custom SVG. Generation prompt follows.

Use case illustration. A beautifully hand-inked, exceptionally detailed industrial technical illustration for a professional floor maintenance website, standalone object cutout on a completely transparent background. Draw a single unbranded commercial high speed rotary floor buffing machine, 3/4 front view slightly above, looking down about 22 degrees. Bold, wide circular buffing deck enclosing the buffing pad, a dark bristled smooth circular pad edge wrapping around its circumference, motor housing on top, two small dark transport wheels at the rear, slender telescopic chrome handle tilted back and going up to the RIGHT ending in a robust horizontal T-shaped control bar with grip handles. The low circular body and deck are the focus and should fill the lower two thirds of the illustration. No power cord. Full machine visible, generous isolation at edges, centered with little spare margin. White enamel, cool silver chrome, deep ink navy, bright cyan process blue panels, small bright lime safety accents. Inspired by a vintage industrial equipment operator manual etched by an expert technical illustrator, confident precise outlines, rich and crisp hatching and stippled shading following the perfect curves, screen printed white highlights, bold readable silhouette. High contrast legible on dark navy background. Not a photo, no gloss 3d render, no background, no ground plane, no shadows below, no backdrop, no diagrams or callout lines, no watermark, no symbols, no lettering or numbers, no labels, no logo, no people.

## Local QA

- All three runs of `pnpm --filter @spletne/cli spletne shots servokom --port 3303` completed. Each produced the full desktop page, five desktop tiles, full mobile page and six mobile tiles.
- Extra Chromium checks covered 360, 390, 768, 1024, 1280 and 1920 with no horizontal overflow. The switch bank ended at 780.53px at 390 and 693.02px at 1280. At 360, 390 and 1280 tested Space and arrows across all four process states, blind toggle via touch or Enter plus Space, tel and mailto targets, and the actual downloaded vCard. Verified escaped commas, CRLF and +38641459077. At 360 and 390 tested reduced motion with zero-duration machine transitions. Device checks used emulated Chromium viewports. No native phone import or call was made.
- Final CLI and site checks all exited 0. Selected output lines below.

~~~text
$ tsx src/index.ts lint servokom
lint ok
$ tsc --noEmit
$ next build
▲ Next.js 16.4.6 (Turbopack)
✓ Compiled successfully in 304ms
Finished TypeScript in 2.5s ...
✓ Generating static pages using 7 workers (4/4) in 810ms
$ tsx src/index.ts check servokom --port 3303
INFO  page-height: 3.5 screens at 1920px (3780px).
INFO  page-height-mobile: 5.1 screens at 390px.
check ok
~~~

## Focused change after round 3 review

The floor fragment on desktop-01 and mobile-01 used chips much like those in the separate terrazzo sample. Replace the fragment's surface pattern with fine marbling in a pale warmer shade, keeping the stone detail, contact decoration and library books unchanged.

## Visual review · round 4

Archived /tmp/servokom-round-4. Reviewed every file using view_image. A binary comparison against round 3 confirmed that changes are confined to the two first tiles and their corresponding full-page captures.

| Image | Result |
|---|---|
| desktop-full | The warmer linoleum is distinct from the stone diagram. No composition or length change. |
| desktop-01 | Fine irregular veins remain visible between cyan films. The pointer and edge line up. |
| desktop-02 | Blind and window unchanged. |
| desktop-03 | Industrial markers align and the stone chips remain visible. |
| desktop-04 | Books, dates and leaves unchanged. |
| desktop-05 | Return link and company name untouched. |
| mobile-full | Floor color stands apart even at the full-page viewing scale. |
| mobile-01 | Marbling visible at 390px. All controls and description stay above the fold. |
| mobile-02 | Window fully visible with lift button. |
| mobile-03 | Factory annotations and letter keys intact. |
| mobile-04 | Terrazzo, wood and textile views unchanged. |
| mobile-05 | Original leaves and contact slip unchanged. |
| mobile-06 | The registered name still fits cleanly across two lines. |

### Round 4 verification

The existing Servokom dev server held the Next dev lock. Verified its HTML title and used the running instance for both rendered checks and shots. Left that server running. Lint, type checking, production build, rendered checks and shots succeeded.

~~~text
$ tsx src/index.ts lint servokom
lint ok
$ tsc --noEmit
$ next build
✓ Compiled successfully in 288ms
Finished TypeScript in 2.1s ...
✓ Generating static pages using 7 workers (4/4) in 667ms
$ tsx src/index.ts check servokom --url http://localhost:3000/
INFO  page-height: 3.5 screens at 1920px (3780px).
INFO  page-height-mobile: 5.1 screens at 390px.
check ok
$ tsx src/index.ts shots servokom --url http://localhost:3000/
~~~

## Round 5 and independent reviews

The round 4 QA pass found a few low-contrast pixels under the coating label on the dotted background. Added a dark backing, then reran shots using the running preview at http://localhost:3000/. Both full views and all eleven tiles were opened. Desktop 01 and mobile 01 retain the labelled marbled linoleum and two protective layers. The coating caption is more legible. Desktop 02 and mobile 02 keep the blind and control together. Desktop 03 and mobile 03 retain all three correct factory pointers. Desktop 04 and mobile 04–05 retain readable samples, reference and contact details. Desktop 05 and mobile 06 keep the return link visible. The full views showed no new gaps or collisions.

Two independent critics each saw all 13 screenshots for their round and the 9 references.

| Category | Round 3 | Round 5 |
|---|---:|---:|
| Specificity | 9 | 9 |
| Visual depth below the hero | 9 | 9 |
| Signature | 9 | 9 |
| Craft | 9 | 9 |
| Mobile | 9 | 9 |

The linoleum texture now differs from the stone. Kept the client's original water photograph at contact for its connection to the existing brand, though both reviewers preferred a more technical finish. The small phone diagram annotations remain a compromise. The books give years and page numbers without outbound links. Source documents are linked above.

[Stripping stage](.shots/floor-1280.png) · [Raised blind](.shots/window-390.png)

## Final local validation

Ran lint, site typecheck and build, followed by rendered checks against the existing preview at http://localhost:3000/. Verified the prior site's saved defaults do not override this design. Checked thirteen widths between 360 and 1920 for overflow, 44px controls, unavailable images, broken fragment targets and schedule copy. No failures. Axe checked the site header, main and footer at 360, 1280 and 1920. Since some backgrounds require manual contrast review, checked the screenshots and sampled text contrast separately. This is a local browser test. Live tracking, phone calls and production publishing were outside its scope.

~~~text
lint ok
$ tsc --noEmit
✓ Compiled successfully in 327ms
  Finished TypeScript in 1825ms ...
✓ Generating static pages using 7 workers (4/4) in 724ms
INFO  page-height: 3.5 screens at 1920px (3780px).
INFO  page-height-mobile: 5.1 screens at 390px.
check ok
servokom legacy checks complete
axe 16 passed 0 failed [ 'color-contrast' ]
axe 16 passed 0 failed [ 'color-contrast' ]
axe 16 passed 0 failed [ 'color-contrast' ]
Page errors []
contrast sampled 1920 89 lines, review []
contrast sampled 1280 90 lines, review []
contrast sampled 360 102 lines, review []
~~~

Workspace typecheck passed. Workspace tests passed with 155 passed and 9 skipped. Protected files match the originals. [Desktop](.shots/desktop-full.png) · [Mobile](.shots/mobile-full.png) · [All three previews and scores](../../.shots/bespoke-review.html#servokom). The captures are local and ignored by Git.

Before any later release confirm photo rights and claims, review existing admin edits and sync the approved schema. Check wildcard DNS at Spaceship, Vercel bot protection, AI bot denial and rate limits for POST /gate. Set the password in the admin only after approval.
