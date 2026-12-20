# HANDOFF · Čistilni servis Kristina

20 December 2026 · Local preview only · Six sections · Slovenian

## The page
A family cleaning service for Maribor and the immediate area, registered in 2008. The lead addresses office managers and residents who care about how cleaners treat their belongings.

- The first two sections form the **Izberite prostor** explorer. Select a room on the miniature or use the illustrated controls below it to read the scope and compose an e-mail about that space. The subject changes to match the selection. The visitor can call directly.
- The closed drawer and kitchen tap illustrate discretion at home. Office copy uses the firm's own promise about documents.
- The renovation section changes the illustration and description for glass, blinds and floors. The service area has a hand-drawn panorama of Lent, the Old Bridge and the Drava.
- The closing invitation uses Kristina's published telephone, e-mail and registered office. No collection of visitor data in the client design. The platform block remains under the footer.

The preview copy is in `src/content.ts`. New groups prevent older published copy from overriding the redesign. Only `brand` and `contact` retain their field paths. The admin schema has not been synced. The shared gate, tracking and NextSteps wiring are unchanged.

**Differences from brief** · The water highlights are drawn. The closing glove has a pair of logo reflections instead of call rays. The surface selector uses buttons with click, tap or keyboard activation for deliberate selection. A single swipe of yellow under the headline and the Drava curve tie the sections together. Local Bricolage Grotesque and Hanken Grotesk include Latin Extended and their licenses.

## Claims and evidence
- **CLAIM** · Confirm the company's statements about being family-run, cleaning without disrupting work, treating documents and property carefully, and keeping drawers and cabinets closed. See [Storitve](https://servis-kristina.si/storitve/) and [O nas](https://servis-kristina.si/o-nas/). Date of registration, address and contacts are sourced in RESEARCH.md.
- **MISSING** · No verified work, team, premises or vehicle images, official social profiles, attributed testimonials, client logos, named references, awards, certifications or vector logo. No reliable current figures for price, hours, staff, customer count or retention. Travel limits, equipment brands, access agreements and enquiry procedure unconfirmed. Conflicting historical prices omitted.
- **DEFAULT** · Suggested message fields adapted from the company's enquiry questions. The locality scene is illustrative. No service radius or appointment availability is implied.

## Image notes
The original 1000 × 500 logo and cropped icon are taken directly from the firm's files in `research/assets`. `hisa.webp` is a generated illustration of a fictional house. The panoramic skyline, room icons, blinds and floor machine are original SVG drawings. No image is presented as evidence of work performed.

| Stock from the client website | Use | Status |
|---|---|---|
| site_ciscenje_2.jpg | Mirror and squeegee | replace when real photos exist |
| site_ciscenje_3.jpg | Closed drawer | replace when real photos exist |
| site_ciscenje_4.jpg | Tap inset | replace when real photos exist |
| site_roka_ciscenje.jpg | Contact glove | replace when real photos exist |

## Visual review

### Round 1
Viewed all tiles plus both complete pages in /tmp/kristina-round-1, and the complete 1920, 1280, 360 pages and alternate illustrations in /tmp/kristina-1-*.png.

| Tile | Findings before revision |
|---|---|
| Desktop 01 | Soft, compressed logo. Too-tight tracking on the headline, pointer ends above the roof. |
| Desktop 02 | Excess gap above privacy title. Service heading and action sit at odd heights against selector. Tap crop appears soft. |
| Desktop 03 | Heavy steps, generic arrows. Squeegee appears grainy. |
| Desktop 04 | Birds and sun too close to short last line. Flat centre of riverbank has a visible gap, clock face is empty. Hand cropped at elbow. |
| Desktop 05 | Footer mark appears blurred. |
| Desktop full | Hero has good emphasis, but typography in other headings too dense and office text is less specific than the household message. |
| Mobile 01 | Narrow clearance on both outer pins. Hint too close to edge and roof, orphaned preposition at end of first line. |
| Mobile 02 | Visual emphasis falls off under selector, with too little space ahead of mail link. |
| Mobile 03 | Glint touches the circular inset, steps lose icons. |
| Mobile 04 | Half of sun outside viewport. Fingertips too close to top edge. |
| Mobile 05 | Stray dot starts second address line. Footer mark needs same fix as header. |
| Mobile full | Top feels denser than bottom, spacing around the house needs refinement. |
| Extra checks | 360 has same pin issues. Slight caption wrap imbalance on 1280 floor art. 1920 riverbank gap most evident, room paragraph has short second line. |

### Round 2
Viewed all tiles plus both complete pages in /tmp/kristina-round-2 and the 1920, 1280, 360 versions in /tmp/kristina-2-*.png. Compared selections with the service heading at each width.

| Tile | Result after fixes |
|---|---|
| Desktop 01 | Crisp original logo on white. The arrow now leads to a room. Heading fits three lines at 1280, 1440 and 1920. |
| Desktop 02 | Larger room controls balance the details. The privacy text is a little shorter than the photo, but the lock anchors it within the composition. |
| Desktop 03 | Individual glass, blind and tile icons clarify the offset controls. Mirror photo is sharper, with natural shallow focus. |
| Desktop 04 | More air above the bridge. The sun behind one spire echoes the yellow glove below. The right corner still includes a small part of the arm. |
| Desktop 05 | Logo sharp and footer links fully visible. |
| Desktop full | Six different compositions with consistent ink and yellow. No remaining layout breaks. |
| Mobile 01 | Arrow curls into the first pin. Pins have clearance, cover parts of the outer walls and leave room interiors legible. Lead wraps cleanly. |
| Mobile 02 | Mail target separated. The office heading fits closely at 360. |
| Mobile 03 | Glint on the handle, light gap at the inset, visible selector icons. |
| Mobile 04 | Sun fits. Outer bridge edges cropped intentionally. Fingertips have headroom. |
| Mobile 05 | Dedicated address line, sharp mark and clear tap targets. |
| Mobile full | House and service controls sit directly together. No unintended clipping or overflow. |
| Extra checks | All three room names selected correctly at 360, 1280, 1920. First screen and privacy photos retain detail, alternate surface artwork remains legible. |

### Round 3
Used `spletne shots kristina --url http://localhost:3000` against the existing local preview after a second Next server timed out on 3294. Viewed all 12 images in /tmp/kristina-round-3 plus the 360, 1280 and 1920 full pages.

| Tile | Result after copy edits |
|---|---|
| Desktop 01 | Three balanced lines introduce the family business and commercial clients. The heading and arrow stay clear of each other. |
| Desktop 02 | Office description finishes with a short two-word line. Email link aligns with the room labels. Shorter privacy text still balances the drawer image. |
| Desktop 03 | All three surface icons, arrows and caption are distinct. |
| Desktop 04 | Skyline and contact invitation remain clear. The photo still includes a sliver of arm in the right corner. |
| Desktop 05 | Footer mark sharp and links legible. |
| Desktop full | No visual breaks following the copy edits. |
| Mobile 01 | Both the heading and new introduction fit three lines each. Both links and all room controls fit comfortably. |
| Mobile 02 | Office heading fits one line. Body and email link are separated. The office privacy example fits two lines. |
| Mobile 03 | Glint stays clear of the tap inset. Surface choices remain legible. |
| Mobile 04 | Sun visible behind the towers. Outer arches intentionally cropped. |
| Mobile 05 | Address has its own line with no stray separator. Footer remains crisp. |
| Mobile full | No unintended clipping, collisions or horizontal overflow. |
| Extra checks | At 360, 1280 and 1920 the heading retains three lines with clear spacing between letters and accents. The office heading is a close fit at 360. All three room controls selected the correct heading. |

The orchestrator reran lint, typecheck, build, both legacy-content fixtures and `spletne check kristina --url http://localhost:3000`. All passed, with 3.6 screens at 1920 (3855px) and 4.8 screens at 390.

## Checks
Round 1 ran lint, site typecheck, build and rendered check successfully, with 3.5 screens at 1920 (3813px) and 4.8 screens at 390. The orchestrator independently reran all four after round 2.

```
spletne lint kristina
lint ok
pnpm typecheck     passed
pnpm build         passed
spletne check kristina --port 3295
INFO  page-height: 3.6 screens at 1920px (3855px).
INFO  page-height-mobile: 4.8 screens at 390px.
check ok
```

Workspace checks from the orchestrator passed with 155 tests passing and 9 skipped. Additional QA covered both legacy-content fixtures, keyboard and pointer choices at 390 and 1280, 11 widths from 360 to 1920, axe with zero failing rules, and a minimum 5.23:1 text contrast among manually tested pairs.

The local control plane returned 404 for the shared NextSteps status request in the orchestrator's preview. NextSteps used its fallback without the expiry badge. No live requests, admin writes or deployment were required. Screenshot mode hides that shared block.

## Fresh review of round 2
The independent critic scored specificity 8/10, depth below the hero 9/10, signature 8/10, craft 9/10 and mobile 9/10. The review noted the business offer was less visible than the residential examples. For round 3, added shops and practices to the introduction, moved document care to the office service and kept the office example focused on avoiding interruptions. The house already scrolls to service details on activation. A suggestion to add timing was excluded per the request.

## Final independent review

A second fresh-context critic reviewed the 12 final screenshots and all nine reference images. Both reviews cleared the minimum of 8 in every category.

| Category | Round 2 | Round 3 |
|---|---:|---:|
| Client specificity | 8 | 8 |
| Visual depth below the hero | 9 | 9 |
| Signature component | 8 | 8 |
| Craft | 9 | 9 |
| Mobile | 9 | 9 |

The critic found the office scope less concrete than the domestic example. Ask Kristina for verified shop and practice tasks before expanding this panel. We excluded unverified tasks and kept schedules off the site. The staggered desktop surface buttons remain a reference to stairs. The critic preferred left alignment for scanning. At 390 and 1280, browser tests verified that each house button brings its details into view, highlights the matching selector and updates the mail subject. No e-mail was sent.

[Desktop](.shots/desktop-full.png) · [Mobile](.shots/mobile-full.png) · [1920](.shots/full-1920.png) · [1280](.shots/full-1280.png) · [360](.shots/full-360.png) · [Blinds](.shots/blinds.png) · [Floor](.shots/floor.png). These local captures are ignored by git. Running shots refreshes that folder.

## Artwork provenance

The built-in image generator produced one transparent illustration. The optimized file lives at [src/assets/hisa.webp](src/assets/hisa.webp). The generation prompt is reproduced below.

> Use case: product-mockup. A transparent-background cutout for an interactive cleaning-service web page. Landscape 6:5 or square. An exquisitely detailed, cheerful sunlit studio photograph of a meticulously handcrafted architectural dollhouse, cutaway miniature nineteenth-century Maribor townhouse in warm white stucco with a terracotta tiled pitched roof with tiny dormer, chimney and cyan trim, neat wood furnishings and expressive potted greenery. Front wall removed to clearly see inside. Seen front-on at a slight three-quarter angle from a little above. Three distinct zones: UPPER LEFT bright warm residential kitchen with sink, table, yellow chair and closed wooden drawers. LOWER LEFT cozy modern office with oak desk, computer monitor, blue swivel chair, books, documents and leafy plant. RIGHT SIDE full height continuous staircase with blue railings leading down to an arched glass entrance. On the little paved base at FRONT RIGHT, deliberately OVERSIZED relative to the building, a glossy cyan cleaning bucket containing a white spray bottle with bright blue sprayer and a squeegee poking out, vivid yellow rubber gloves draped over the rim. Bucket about a quarter of the house's height. Keep all three rooms easily visible. Tiny topiary, little flowers, paving stones. Sharp fine tactile textures, warm sunlight from left, lovely realistic soft shadows, premium crafted scale model realism and charm. Compact and balanced silhouette. Entire subject in frame including roof and base, centered, narrow clear margins on all sides. Isolated on transparent background, no text or labels, no logos, no watermark, no people, no backdrop.

## Before any future release

Review any saved admin edits before syncing the new schema. Verify the preview status endpoint, wildcard DNS at Spaceship, Vercel bot protection, AI bot denial and rate limiting on POST /gate. Set the password in the admin only after approval.
