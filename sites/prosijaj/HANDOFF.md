# PROSIJAJ — preview handoff

## Page

1. Exterior architectural study with four named selections, service and treatment scope, and material close-ups cropped from the same illustration. Facade starts selected with Tone’s published excerpt. Wood includes Jože’s published excerpt.
2. Commercial folio with four published sets of tasks and the Erpo account in a separately framed quote panel.
3. Large fictional glazing study, with window-frame and construction-residue callouts next to the published treatment and a separately attributed Vrtci Medvode excerpt. Two smaller indoor service scopes follow.
4. Vrtci Škofja Loka’s excerpt next to six company-published reference marks.
5. Schematic Kranj and Ljubljana site coverage with contact rails and address. The company footer is followed by the shared Spletne next-steps block.

## Fact and asset record

The present company name, address and contact data are corroborated. The service menu and task list reproduce the offerings published by PROSIJAJ. Scope agreement, the possibility of working when premises are empty, and the extended service area are company-published claims. All customer statements and reference relationships are attributed to the company’s public pages. Quote and logo reuse rights and current relationship status need confirmation if the preview becomes a public site.

**DEFAULT.** Request the locality, affected surface, approximate size and access constraints when speaking to the company. The contact diagram communicates two named service areas. Its geography is schematic.

**MISSING.** High-resolution documented jobs, before-and-after matches, staff and equipment imagery, price list, verified qualifications or guarantees, response times, and boundaries or travel fees.

| Local file | Provenance and use |
|---|---|
| `src/assets/logo.png` | Original transparent PROSIJAJ logo from the first-party site. Header wordmark. The app icon crops its O/droplet. |
| `src/assets/exterior.webp` | ImageGen illustration commissioned for the design, source `/tmp/spletne-trio/prosijaj-exterior.png`, 1536×1024. Converted to WebP with Pillow at quality 89. Explicitly labelled “Ilustracija površin”. |
| `material-roof.webp`, `material-facade.webp`, `material-timber.webp`, `material-paving.webp` | Four direct crops of the same approved ImageGen exterior source. Labelled “Detajl ilustracije”. |
| `src/assets/glazing.webp` | Generated fictional glazing study, visibly labelled “Ilustracija stekla in okvirjev”. Original at `/tmp/spletne-trio/prosijaj-glazing.png` (1536×1024), encoded with Pillow at quality 89. Its portrait of a fictional building is separate from the Vrtci Medvode quotation. |
| `erpo-BARVNI-1.png`, `iskraemeco-BARVNI.png`, `kibuba-BARVNI.png`, `alpetour-BARVNI.png`, `vanden-BARVNI.png`, `domsistemi-BARVNI.png` | Original first-party hosted marks published as PROSIJAJ references. Contact company to confirm rights before public use. |
| Local area graphic | Locally drawn SVG with HTML labels. No external maps or boundary claim. |
| Syne and Manrope | Supplied Fontsource variable WOFF2 subsets, Latin and Latin Extended, with OFL notices in `src/fonts`. |

Base URLs for the photos and references are listed in [RESEARCH.md](RESEARCH.md#assets-list-every-real-photo-found-site-facebook-brochures). The image prompt is retained at `/tmp/spletne-trio/prosijaj-prompt.txt` and quoted here for the handoff record.

> Use case stylized-concept. Landscape 3:2 standalone architectural campaign illustration for a Slovenian exterior surface care company. Close, three-quarter low-angle exterior study of ONE physically believable contemporary Slovenian steep-gabled masonry building. Ground level camera, bold perspective, no detached model, no cutaway or interior. Top center at approximately x48%, y28% show broad expanse of individual faceted dark slate roof tiles and a clear silhouette against clear saturated ocean-blue sky. Look down the parchment-white mineral-render wall around x40%, y57%. Right third around x73%, y62% has unmistakable vertical golden-orange teak rainscreen boards that form the second exterior face of the same building. A wide, rich field of blue-grey rectangular stone pavers in perspective fills the foreground around x43%, y84%. Four visually distinct materials all generous in view. Bold crop at right edge. The roofline breathes. Strong graphic afternoon shadows, saturated clear blue #123783 sky, deep ultramarine #112859 shadows, orange teak, light warm mineral white. A beautiful high-end architectural screenprint with tactile ink and layered gouache, textured but crisp geometry. Fine tactile roof tessellation, mineral texture and paver joints, lighting and composition like a real architectural campaign spread. Fill the frame, no empty text region. No people, brand marks, lettering, watermarks, extra buildings, labels, arrows, floating samples or comparison panels. This is a fictional illustrative building and not a documented job.

Glazing prompt record at `/tmp/spletne-trio/prosijaj-glazing-prompt.txt`.

> Use case stylized-concept. Landscape 3:2 editorial window study for a Slovenian exterior and glazing services brochure. Tight 3/4 view of one wide, substantial, dark ultramarine architectural window frame seen from inside an anonymous fictional newly renovated kindergarten, with three adjacent clear panes and precisely intersecting mullions, a shallow slate sill, white mineral interior reveal. Sloping shaft of afternoon light reflects as a confident diagonal across the glass. Outside, subdued foliage and a hint of warm sunny light, softly rendered. One small pale, realistically localized trace of post-construction residue is visible along lower glass near one edge of the frame, never treated as a result or comparison. Bold close-up crop with mullions and glazing natural and physically credible. Elegant tactile architectural screenprint and layered gouache with fine pigment texture, peers with a premium exterior campaign, deep ocean blue, vivid cyan highlighted reflections, warm slate, paper ivory, small touches of amber. Carefully composed strong optical planes. No text, words, brands, logos, people, hands, sprays, generic stock tools, labels, arrows, watermark, or impression of a named building. The whole scene is a fictional illustration of glazing and frames, not evidence of any project.

## Implementation differences from the design specification

The artwork carries the same named tab controls on desktop and mobile. The tested 3:2 plate offers room to keep each control attached to its own material across widths, with no duplicate tab group or detached mobile names. The final design places more emphasis on work context through the glazing drawing and published quotes, with six marks in the reference ledger.

## Checks

- `pnpm --filter @spletne/cli spletne lint prosijaj` — `lint ok`.
- `pnpm typecheck` — exit 0.
- `pnpm build` — compiled, generated app icon and dynamic page, exit 0.
- `pnpm --filter @spletne/cli spletne check prosijaj --port 3311` — `check ok`. Round 5 report 3653px at 1920px (3.4 screens), mobile 5.3 screens.
- Protected platform modules compared byte for byte to scaffold and matched.

## Visual review

### Round 1, `/tmp/prosijaj-round-1`

| Render | Findings before revisions |
|---|---|
| `desktop-01` | The headline wraps to four lines. Broaden its measure and tune the display size. The image selectors align with each material. Tone’s short fragment needs work context. |
| `desktop-02` | The commercial plate and folio align. The intro could have more intentional shape at the left. The next section begins with three ordinary rectangles. |
| `desktop-03` | Weaker detail after the hero. Interior copy ends on an orphaned word and the quote blocks read as three similar boxes. Lead the reader through one featured statement followed by two quieter references. |
| `desktop-04` | Map labels align roughly with the route but its angular line and overlapping texture feel mechanically patterned. Give the track, region outlines, and point geometry a clearer relationship. Emphasize the direct call. |
| `desktop-full` | Strong and site-specific opening. Take similar care with the shapes farther down. Tighten upper padding where it delays seeing the selected material detail. |
| `mobile-01` | Art and names hold. At narrower widths check crowding and ensure state content begins immediately after the plate. |
| `mobile-02` | “Generalno” breaks mid-word. Improve the task column offsets. The photo caption is small and a no-quote state may leave a visual gap. |
| `mobile-03` | Image strips on the left help scanning, but one photo crops the scene awkwardly and the three strong straight rules are repetitive. Shape the photo joins. |
| `mobile-04` | Mobile references are a single tall stack of repeated boxes. Restyle the institution notes as a smaller companion group. Quote excerpts deserve enough surrounding wording to stand on their own. |
| `mobile-05` | Topographic texture has visible interference at this resolution. Keep both cities and the route legible at 360px. |
| `mobile-full` | Solid overall density. Make the business title and photo framing feel more deliberate compared with dense, familiar stacked content. |

The quote revision source is the original [Mnenja strank](https://www.pro-sijaj.si/mnenja-strank/) and [Reference](https://www.pro-sijaj.si/reference/) text, with the source excerpt attributions retained.

### Round 2, `/tmp/prosijaj-round-2`

| Render | Review after revisions |
|---|---|
| `desktop-01` | Headline and proof occupy the same opening screen. Both headline phrases stay on distinct lines. All four controls attach to their own materials. |
| `desktop-02` | Business folio has complete rows and aligned caption. The three interior images connect along beveled joins and the three scopes remain separable. |
| `desktop-03` | Featured Erpo statement and registration detail establish a different composition from the business folio. The two companion notes and logo strip are visible without interaction. |
| `desktop-04` | Both contact actions and the schematic connection read clearly. The map is distinguishable from the adjacent address. |
| `desktop-full` | The entire page has a consistent blue identity, with composition varying from the exterior plate to the office folio, continuous photo strip, references and map. |
| `mobile-01` | Image legend, photo scope and named controls stay visible. No cropping of labels. |
| `mobile-02` | “Generalno” and other scope terms fit. Photos are distinctly identified as illustrative. |
| `mobile-03` | Mobile service photos have diagonal joins and readable text. Original low-resolution images remain illustrative and some look softer on desktop. |
| `mobile-04` | Erpo reads as the primary quote. The institution notes are compact and published marks retain their proportions. |
| `mobile-05` | The two place labels fit and the route ends visibly at each marked location. Call action is the first visible contact priority. |
| `mobile-full` | Rechecked the five-section vertical flow and caption legibility. No overlap or clipped text. |

### Interaction checks

- Verified all four panels at 360, 390, 768, 1280 and 1920px using touch at mobile/tablet sizes and pointer at desktop. Verified 44px tap bounds, arrow navigation, Home/End, visible focus, no horizontal document overflow, immediate reduced-motion state changes and working phone/mail destinations. Without JavaScript, the initial facade state and phone link render. The exterior does not cycle automatically.
- Captured roof, facade, timber and paving at 390 and 1280px, plus first-screen focus states at 360, 1280 and 1920px. Extra render location `/tmp/prosijaj-round-2/interactions/`.
- Extra full-width renders at 1280 and 1920 show the two-line headline, intact panes, and both map markers. At 360 the final phone fill reaches over the start of the email address, discovered in the full-page visual after layout bounds had passed. The following round corrects that row.
- All visible links and buttons measured at least 44×44px at 360, 1280 and 1920px. A contrast meter checked 25 text/background combinations against 4.5:1 at all three sizes.

### Round 3, `/tmp/prosijaj-round-3`

The final mobile contact correction reserves natural width for the phone action and a 12px gap before email. The 360px contact crop and 390px fifth tile show both hit areas and both place labels clearly. Compared all previous tiles pixel for pixel. Desktop and mobile tiles 1–4 were identical, and the full mobile render changed only within the contact row. Re-checked 44px control bounds and contrast at 360, 1280 and 1920px on the final CSS.

### Round 4, `/tmp/prosijaj-round-4`

The critic called out the detachment of exterior states, generic imagery and missing narrow reference marks. The revised below-hero evidence follows the work it describes. Four related but visually distinct crops connect the active pin, scope, and material. The roof and paving states now have material art at the same scale as the other states. The only published photographs retained are the labelled office and glass vignettes.

| Render | Findings |
|---|---|
| `desktop-01` | Study selector label sits on the image; the lower seam leads into the same aligned panel. The facade close-up has the expected softness of an enlarged material crop. |
| `desktop-02` | Erpo excerpt, office illustration, and four specific scope bands share a single view. Both photo and quote attributions are visible. |
| `desktop-03` | The two additional indoor services are clear and subordinate to the glass work. Škofja Loka and three reference marks remain together. |
| `desktop-04` | Both contact actions and the map endpoints are still legible. |
| `desktop-full` | Five sections remain visually separate. The larger active study is within the desktop cap. |
| `mobile-01` | Mobile help sits directly against the illustration. Pins retain their material anchors. |
| `mobile-02` | The company’s facade quote follows scope, and both business proof and photo caption remain legible. |
| `mobile-03` | All cadence terms sit above their own fully readable service descriptions. Glazing leads into Medvode’s quote. |
| `mobile-04` | Both household scopes and the first-party proof strip fit. All three marks rendered. |
| `mobile-05` | Contact buttons preserve the previous tiny-width separation. The schematic field remains visible. |
| `mobile-full` | The complete page and its 390px stops were reviewed alongside full renders at 360, 1280 and 1920px. |

Supplemental review under `interactions/`: all surface states re-tested by keyboard, touch and pointer at 360, 390, 768, 1280 and 1920px. Reduced motion and the initial no-JavaScript state both pass. Visible 44px control targets and 25 AA color pairs verified at 360, 1280 and 1920px. At those widths the three reference images decoded and rendered at nonzero dimensions with eager loading. The local server remains available for the orchestrator.

## Backup sections

- **Service-area decision guide**, with roof and driveway access prompts for exterior inquiries.
- **Household services in focus**, using the company-hosted kitchen and ironing images with clear illustrative labels.

## Remaining evidence

First critic scores were 7 specificity, 7 below-hero depth, 8 signature, 8 craft and 7 mobile. Round 4 addresses the gaps. Second review scored 8 specificity, 7 depth, 9 signature, 8 craft and 8 mobile. Round 5 increases the glazing illustration’s presence and makes the reference ledger more substantial. Local tests used the platform’s dev bypass. The shared signed-session visit beacon returned a 404 under bypass, consistent with bypass exiting the guard before signed-session beacon handling. The platform wiring matches the scaffold.

### Round 5, `/tmp/prosijaj-round-5`

| Render | Final visual review |
|---|---|
| `desktop-01` | The mounted facade detail retains the window and the plaster texture. Its smaller crop is clearer than the previous full-width texture. |
| `desktop-02` | Commercial scope remains a full-width folio column. Erpo’s direct statement replaces the anonymous office image. |
| `desktop-03` | The commissioned glazing illustration provides a second large visual anchor. Two labels connect the frame and construction residue to the matching service. The nursery quote is set apart from the fictional image. |
| `desktop-04` | The original six logos have centered, proportionate boxes and stay distinct from the school excerpt. The complete contact area remains visible. |
| `desktop-full` | The study, commercial folio, optical glazing plate, references, and contact are clearly distinguishable. |
| `mobile-01` | Headline, call action, four pins and their helper fit together. |
| `mobile-02` | The compact crop and plain office quote lead cleanly into the stacked scope folio. |
| `mobile-03` | Cadence labels stay intact. Both window annotations fit the smaller drawing. |
| `mobile-04` | The glazing scope and nursery quote stay grouped. Both additional services remain readable. |
| `mobile-05` | The six marks are present, with both contact links separated. |
| `mobile-06` | The service-area caption and footer remain legible. |
| `mobile-full` | The layout reads continuously. Reviewed full captures at 360, 1280 and 1920px as well. |

One immediate laptop capture preceded the roof detail’s lazy decode. The four locally bundled detail images now load eagerly, and the final interaction capture waits for each active image to decode. The all-state renders and widths are in `interactions/`.

## Final independent visual review

| Criterion | Round 3 | Round 4 | Round 5 |
|---|---:|---:|---:|
| Specificity | 7 | 8 | 8 |
| Depth below the hero | 7 | 7 | 8 |
| Signature | 8 | 9 | 8 |
| Craft | 8 | 8 | 8 |
| Mobile | 7 | 8 | 8 |

Round 5 passes all five categories. The critic identified an empty roof sample in one desktop interaction capture. The four local swatches now load eagerly, the state captures wait for decoding, and the updated 1280px roof capture shows the material at the intended size. The paving close-up retains some softness. Verified work photography is the remaining client asset gap.

Additional browser checks against http://localhost:3311/ passed at 13 widths, including the header call link’s accessible name and desktop and mobile focus states. Axe reported zero automated violations at 360px, 1280px and 1920px, and contrast sampling found no flagged text. Blank contact values omit their corresponding links. The local control plane serves defaults and draft status only.
