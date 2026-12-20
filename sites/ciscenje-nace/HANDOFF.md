# Čistilni servis Nace d.o.o. · local preview handoff

## Round 1

Archived at `/tmp/ciscenje-nace-round-1`. Reviewed all 13 images.

| Screenshot | Observed before revisions |
|---|---|
| Desktop full | Distinct photographic lead and lower print spread. Excess space between the lead type and supporting copy reduces the visual relationship. Price dial reads as decoration. |
| Desktop 01 | The grinder is readable in both views, but the loupe's controls sit close to the bottom of the first screen. The softened logo is visible. |
| Desktop 02 | The outlines of both plan illustrations read as thin boxes, especially the smaller general-cleaning drawing. |
| Desktop 03 | The dark photo backdrop behind the stone samples contains incidental parts of the larger scene. The adjacent work-print credit is too far from its heading. |
| Desktop 04 | The three pricing rows appear independent of the brass dial. The heading wraps after a short preposition. |
| Desktop 05 | Contact footer is clear. Its two arrow glyphs carry an unintended underline. |
| Mobile full | Watermarks are intact. Both loupe selectors sit a full screen below the introduction. The service diagrams and their headings lack visual integration. |
| Mobile 01 | The loupe overlays the photo's lower edge and almost touches the lower photo caption. |
| Mobile 02 | Photo controls require scrolling into the second tile. The tiny diagram above the first service feels detached. |
| Mobile 03 | All stone labels fit, but incidental darker material in the cropped swatch competes with the diagram. |
| Mobile 04 | Both subjects remain clear, even on the night photo. Its lower-right watermark sits close to the print margin, so preserve the full framing. |
| Mobile 05 | The small unconnected ring leaves an unusable band of space beside the price factors. |
| Mobile 06 | Both direct contacts and the postal address fit. Remove inherited arrow underlines and check fit one size narrower. |

## Round 2 and additional viewports

Archived at `/tmp/ciscenje-nace-round-2`. Reviewed all 13 CLI images and supplemental 1920px, 1280px and 360px views.

| Screenshot | Review |
|---|---|
| Desktop full | Typographic lead, documentation plate, service drawings, mineral sample, work prints and price/contact have separate compositions. Better visual connection between call and opening headline. |
| Desktop 01 | Full grinder photograph and both controls in view at 1440 × 900. Both image details have visible active state. The photo's credit continues just below the screen cut. |
| Desktop 02 | The distinct floor and room plans have stronger strokes and physical depth. Labels retain a readable line length. |
| Desktop 03 | Stone surround is a direct crop of the visible stone. Print on the right is dark in the original and retains context and watermark. |
| Desktop 04 | Price factors use a shared line with three marked branches. Balanced wrapping keeps the title on two natural lines. |
| Desktop 05 | Arrow decorations are clear of the link underlines. Footer sits beneath the contact section. |
| Mobile full | All six sections follow reading order. The loupe is an intentional overlay on the photo with lower captions separate. |
| Mobile 01 | Loupe labels begin at approximately 396px with the original photograph at 487px and the loupe at 761px. Both controls and the machine are visible within the 844px viewport. |
| Mobile 02 | Watermark, written credit and active detail description remain distinct. Service drawing gains presence without crowding text. |
| Mobile 03 | The three specimen labels stay aligned and fit, including the two-line window sill label. |
| Mobile 04 | Prints retain both watermarks at their natural aspect ratios. Separate offsets establish the desired visual asymmetry. |
| Mobile 05 | The measured branches make all three factors visible and maintain legible explanatory copy. |
| Mobile 06 | Stacked labels and the address card show complete contact values. |

The mobile plate stacks the detail controls above the original photograph and overlays only the enlarged circular crop. The lower-left mounting point leaves the original photographer credit unobstructed. The full 600 × 800 original limits fine detail at higher magnification; the enlarged inset intentionally uses the original pixels. The wood-work photograph is naturally dark. Both are retained as evidence from the company's published profile.

## Asset provenance

| Bundled file | Provenance and use |
|---|---|
| `src/assets/nace-logo.jpg` and `src/app/favicon.ico` | Header crop removes white padding around the original published logo. Favicon is a small crop of the original lowercase “n”. [Original company logo on Povezujemo.si](https://povezujemo.si/wp-content/uploads/2024/12/cistilniservisnacedoo15-1499081444.jpg) |
| `src/assets/nace-profile-03.jpg` and `src/assets/stone-grain.jpg` | Full original at the top, also reused for both loupe details. Separate 268 × 142 stone-only crop from x=120 and y=422 used as decorative texture in the surfaces section. Original image displays the publisher’s watermark. [Original photo](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-3-39.jpeg) |
| `src/assets/nace-profile-01.jpg` | Full upholstery work photo with intact watermark. [Original photo](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-1-41.jpeg) |
| `src/assets/nace-profile-02.jpg` | Full terrace work photo with intact watermark. The caption describes the photographed scene and states the separately published outdoor service by arrangement. [Original photo](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-2-40.jpeg) |
| `src/assets/fonts` | Cormorant Garamond and DM Sans, packaged from the supplied Fontsource Latin and Latin Extended variable WOFF2 files. OFL notices are adjacent to the corresponding files. |

The research copies of the logo and five photographs remain intact. Photos `04` and `05` are archival alternatives. Service drawings, stone profiles, price ring and contact decoration are site-specific CSS illustrations. There are no generated or stock images.

## Content notes

- **MISSING:** Cleaning tenure, verified outcomes or paired comparisons, client names, company-published reviews, certificates, exact coverage boundary, opening hours, price list, inspection charges, staff identities, dates and job locations. Kept out of the preview.
- **DEFAULT:** The suggestion to state the location, size and requested service over the phone. The preview expresses the visit and advance cleaning-plan agreement published by the company. The no-contact-data message serves as a conditional editor fallback.
- **CLAIM:** The company's published characterisation of its pricing and third-party reviews stay in the research. Service descriptions and photographed subjects are drawn from the [Povezujemo.si company profile](https://povezujemo.si/cistilni-servis-nace-d-o-o/).
- **Backups:** A standalone “Pred vselitvijo” section with a post-renovation scope graphic if this topic moves out of Services. A standalone local “Kje delamo” section if local coverage moves out of Contact.

## Checks

- `pnpm --filter @spletne/cli spletne lint ciscenje-nace` → `lint ok`.
- `pnpm --dir sites/ciscenje-nace typecheck` → `tsc --noEmit`, exit 0.
- `pnpm --dir sites/ciscenje-nace build` → Next.js 16.4.6 compiled in 638ms, TypeScript in 2.1s and page generation 4/4. Dynamic home route. Exit 0.
- `pnpm --filter @spletne/cli spletne check ciscenje-nace --port 3313` → `INFO page-height: 3.6 screens at 1920px (3914px).`, `INFO page-height-mobile: 5.6 screens at 390px.`, `check ok`.
- `pnpm --filter @spletne/cli spletne shots ciscenje-nace --port 3313` → exit 0 twice, with two full-page images and 11 screen tiles in each run.
- Supplemental Chromium checks at 13 widths from 360px to 1920px reported zero overflow, undersized targets, broken images, unresolved anchors, forms outside NextSteps and scheduling controls. H1 measured two lines at all widths.
- Axe WCAG A/AA at 360px, 1280px and 1920px gave 21 passes and zero violations per width. It flagged colour contrast for manual evaluation on layered surfaces. Pixel sampling checked 72, 73 and 70 lines respectively, with zero flagged. The loupe changed on touch, `Enter` and Space, and rendered immediately under reduced motion. At a 640px layout width with 2× device scale, client links and reflow passed. With JavaScript disabled, the headline, call link, complete photo and six sections still rendered.
- Protected scaffold files compared byte-for-byte: proxy, env loader, content transport, NextSteps option/action wiring, gate, revalidate and Next config. Direct contact and noindex stayed in place. No external script or image requests.

Ready for the independently assigned visual critic. Local check and screenshot server processes terminate on completion.

## Independent review before Round 3

Specificity 7, depth 6, signature 7, craft 7, mobile 7. The critic identified the missing at-a-glance service frequency, a weak secondary service trigger, soft detail and weak mapping in the loupe, detached artwork credit, a mobile pricing layout that sacrificed text measure, and a poorly integrated header logo. Round 3 revises these issues.

### Round 3 review

Archived at `/tmp/ciscenje-nace-round-3`. Opened all 13 CLI images plus the touch and keyboard states.

| Screenshot | Result |
|---|---|
| Desktop full | Revised equal-width services, wider physical stone crop, aligned documentary photographs, connected inspection factors, concise local contact. |
| Desktop 01 | The full photo, both control states and the publisher line fit inside 900px. The brass leader visibly joins marker to loupe. The white header meets the source backing. |
| Desktop 02 | The two service panels now share a baseline and make recurrence and after-construction triggers visible together. |
| Desktop 03 | Treatment labels sit under the stone profiles. The documentary title aligns with the composition beneath it. |
| Desktop 04 | Each documentary photo retains its native watermark and relevant caption. Shared source credit now follows the photographic spread. |
| Desktop 05 | The company’s registered seat and region read cleanly beside the contact card. |
| Mobile full | Reworked continuous mobile layout with title-led services, directly linked loupe and generously set quote factors. |
| Mobile 01 | Readable active description immediately under controls. The photograph begins at 540px, the default loupe begins at 788px. The documented arc state raises the loupe into the first viewport. |
| Mobile 02 | Publisher watermark and source line clear of all overlays. Daily, weekly and monthly text is immediately under the routine-cleaning scope. |
| Mobile 03 | The renovation trigger has the same treatment as the recurring service strip. Three material treatments still fit in one specimen. |
| Mobile 04 | Both photographic subjects and natural widths remain legible. |
| Mobile 05 | The quote factors regain line length. The ring is faint in the background with shorter branch geometry and a compact preparation prompt. |
| Mobile 06 | Contact retains 44px targets with full values on screen. |

The stone backdrop now uses a 421 × 171 crop at x=85, y=410 from the same attributed original. The loupe uses the native JPEG at a lower magnification. Minor softness is inherent in the 600 × 800 original. Visitor preparation moved from Contact to the pricing explanation. Brief copy reflects all edits.

Final results: lint and typecheck exit 0. Next.js 16.4.6 build exit 0, compilation 362ms, TypeScript 1655ms, page generation 4/4. Rendered check using `--url http://localhost:3313/` gives `check ok`, 4215px at 1920px (3.9 screens), 5.5 screens at 390px. The preceding attempt flagged the work spread at 1087px, fixed by reducing desktop section padding. Final screenshot command against the same running server exits 0. Supplemental 13-width audit showed no horizontal overflow, undersized targets, broken images, invalid anchors, client forms or scheduling controls. Axe gave zero violations at 360px, 1280px and 1920px and sampled contrast gave no flagged text. Mobile tap, desktop keyboard, reduced motion, 200% equivalent reflow and JavaScript-off rendering all passed. The orchestrator’s server remains running on port 3313.

## Independent review before Round 4

Specificity 7, depth 7, signature 8, craft 8, mobile 7. The critic requested a genuine redesign below the winning loupe and a state change visible in the first mobile viewport.

## Round 4

Archived at `/tmp/ciscenje-nace-round-4`. All 13 CLI images reviewed.

| Screenshot | Result |
|---|---|
| Desktop full | Scope and pricing now read as one planning sheet. The dark stone study and cream documentary spread add distinct full-width rhythms. |
| Desktop 01 | Logo uses its best available published crop without recompression at delivery. Lead image, source line and both controls stay visible at 900px. |
| Desktop 02 | The venue, scope and recurrence columns make the choices and lead-in to the direct site-visit call legible. Both recurrence and the post-renovation trigger are explicit. |
| Desktop 03 | The actual landing crop is the main image, and its visible tools and arcs place it in the work process. Two drawn profiles and captions state the published stone services. |
| Desktop 04 | Close crops retain their watermarks and bring the commercial activity and wood texture into focus. The source credit is directly below the spread. |
| Desktop 05 | Phone, email and exact registered office are intact in the concise close. |
| Mobile full | Five sections and 5.3 CLI-measured screens. Pricing lives with scope, the terrace frame remains visually distinct and both images fit without losing their original credit. |
| Mobile 01 | Loupe sits upper-right and connects to the machine or marks. Both selectable views fit in the first viewport, distinct from the active marker and grinder. |
| Mobile 02 | Three rows reflow with venue first, a short scope and a bold occasion. Generic service illustrations were removed. |
| Mobile 03 | Site-visit CTA, pricing factors and the next section are readable. The price motif sits off the right edge of its inset. |
| Mobile 04 | The stone edge and profile notes fit. Upholstery task and watermark stay visible within the closer crop. |
| Mobile 05 | Timber description identifies the profile image and states outdoor work by arrangement. It makes no claim of a visible transformation. |
| Mobile 06 | Both contact values fit and the footer is legible. |

The dedicated stone photograph is now a 510 × 298 crop at x=55 and y=364 of the same `nace-profile-03.jpg` shown intact in the hero. `upholstery-detail.jpg` is a 600 × 615 crop at x=0 and y=185 from [original upholstery photograph](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-1-41.jpeg). `terrace-detail.jpg` is a 600 × 617 crop at x=0 and y=183 from [the brighter timber detail](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-4-36.jpeg). Both documentary crops retain the explicit publisher watermark. The wider night terrace photo remains in the historical source inventory. Original job dates, sites and the exact scope depicted in the timber detail remain unverified.

Final lint, typecheck and build exit 0. Next.js 16.4.6 compiled in 355ms, TypeScript completed in 2.1s, and generated pages 4/4. Check against the existing dev server reports `check ok`, 4234px at 1920px (3.9 screens) and 5.3 screens at 390px. Before the final run, the check caught a typographic size above 18px on definition terms. The specimen descriptions now use proper H3 headings and body text. The live server on port 3313 remains running for review.

## Independent review before Round 5

Specificity 8, depth 7, signature 8, craft 8, mobile 8. The critic asked for more depth under the hero and found that the large stone crop repeated the hero evidence.

## Round 5

Archived at `/tmp/ciscenje-nace-round-5`. Reviewed all 13 CLI images. The stone repeat became a dedicated series of original CSS workbench drawings: a tiled floor slab, an inset sill with glazing, and a dressed worktop on cabinet supports. Facets and flecks differentiate the specimens and show exposed surface geometry. Unnumbered rules are compositional and the group is labeled a schematic view. The related details reflect Nace’s published floor renovation and stone grinding scope. A small decorative 143 × 90 grayscale crop, x=245 and y=474 from the [published grinder image](https://povezujemo.si/wp-content/uploads/2024/12/watermark-image-3-39.jpeg), provides texture on the illustration planes. The only complete photograph of this subject is the credited one in the hero.

| Screenshot | Result |
|---|---|
| Desktop full | The new workbench adds a standalone composition between the scope sheet and documentary print spread. |
| Desktop 01 | Clear whole photo, real publisher watermark and both controls are visible within 900px. |
| Desktop 02 | Document grounds the specific business, building and renovation scopes and the visit call. |
| Desktop 03 | Each of the three workpieces has a distinct silhouette and illustrated material edge. Labels and notes are readable without clicking. |
| Desktop 04 | Upholstery head and timber detail remain distinct and credited. |
| Desktop 05 | Contact and registered address remain easy to find. |
| Mobile full | Stacked material rows pair artwork to its annotation in a compact sequence. |
| Mobile 01 | Both controls and the inspection loupe sit in the first viewport. The revised leader stays visible and the loupe avoids the worker. |
| Mobile 02 | Venue, scope and occasion remain contiguous, including post-construction cleaning. |
| Mobile 03 | The scope call flows into the workbench and each drawing remains intelligible as the width decreases. |
| Mobile 04 | The worktop annotation and the upholstery evidence both fit. |
| Mobile 05 | Terrace watermark, context and explicit arrangement remain clear. |
| Mobile 06 | Phone, email and/or registered address have room in the contact placement. |

Rendered check reports `check ok`, with 4207px (3.9 screens) at 1920px and 5.2 screens at 390px. The final archive retains the mobile tap and desktop keyboard images under `nace-touch-marks.png` and `nace-keyboard-marks.png` and supplemental viewport captures. The orchestrator's local server remains on port 3313.

Final rerun after moving the mobile loupe onto the unoccupied left of the photo: `lint ok`, `tsc --noEmit` exit 0, Next.js build compiled in 296ms with TypeScript in 1592ms and static page generation 4/4, `check ok`. Reverified 13 viewport widths, touch and keyboard switching, immediate reduced-motion behavior, 200% equivalent reflow, and JavaScript-disabled rendering. At 390px the stationary loupe begins at 581px. Axe checks had zero violations, and supplemental contrast sampling flagged no text across 360px, 1280px and 1920px. The phone, email and screenshot states passed. The screenshots in the round folder show the final repositioned loupe.

## Final independent visual review

| Criterion | Round 2 | Round 3 | Round 4 | Round 5 |
|---|---:|---:|---:|---:|
| Specificity | 7 | 7 | 8 | 8 |
| Depth below the hero | 6 | 7 | 7 | 8 |
| Signature | 7 | 8 | 8 | 8 |
| Craft | 7 | 8 | 8 | 8 |
| Mobile | 7 | 7 | 8 | 9 |

All five categories pass in round 5. The critic highlighted the service matrix, site-specific stone illustrations and mobile loupe. The available original stone photo limits detail in the enlargement. The scope guide would benefit from a verified stairwell or post-renovation photo when the company can supply one.

Independent browser verification on the existing preview passed again after the final update. No overflow, broken images, undersized controls, forms, schedule controls or page errors at 13 widths. At 360px, 1280px and 1920px axe reported zero automated violations. Contrast sampling reported no flagged text. The development preview uses a local read-only fixture with the default copy.
