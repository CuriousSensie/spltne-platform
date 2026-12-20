# ABC Čiščenje · design handoff

## Screenshot review before changes
### Round 1 · /tmp/abc-ciscenje-round-1
- Desktop full. Hero and closing facade make a good pair. Right edge of hero photo leaves a subtle seam. Too much combined vertical separation around the shutters.
- Desktop 01. Drag instruction touches the lowest label and intersects the rope. DARS white padding obscures the reference heading. Label contrast over blue glass is weak. Cable sticks out past the bend. Intro orphans its last word.
- Desktop 02. Illustration, list and divider legible. Frost edge misses the edge of the desk image. Check for a gap under desk at 1920. Increase plus symbol legibility.
- Desktop 03. Garden crop is soft and misses the pink flowers. Darken under active text. Dividers and titles are clean.
- Desktop 04. The short route to Novo mesto gives the graphic little movement. Make the opening arc longer. Map symbols should be clickable with their labels. Increase visual separation of base and town.
- Desktop 05. Cord graphic ends a little abruptly. Check contrast of buttons on hover. No immediate footer issue.
- Mobile full. Rope label collision and lots of space below the quote. Closing facade subject feels squeezed.
- Mobile 01. Hand almost touches header call. Instruction sits on last stop. Cable thickens at the bend. Caption contrast weak over reflected light.
- Mobile 02. Trim excess space before author. Verify logo padding at intermediate widths.
- Mobile 03. Summary plus very small. General heading tight against artwork. Check 360px.
- Mobile 04. Other spaces show three distinct scenes. Smaller plus signs than warranted by control size. Need stronger shading behind long active text.
- Mobile 05. Check map control sizing, tap on points, stacked postcard. Extra space between base and photo.
- Mobile 06. Very little space between workers and phone plate. Check button wrap at 360px.

### Changes after round 1
- Separated helper, last stop and focus ring. Aligned the cable with the bend and strengthened grading under copy, captions and rope labels. Gave the mobile helmet and hand extra clearance from the phone and adjusted the facade crop.
- Moved logos into bounded slots, reduced quote gap and simplified heading scale. Extended the garden crop towards the flowers and strengthened shading under descriptions. Replaced tiny plus glyphs with drawn strokes.
- Used Maribor as the initial postcard for a longer route. Included map dots in the button hit areas. Made the contact actions full width below 381px.
- Reviewed desktop 1920 and 1280, 900, 768 and 360. Verified the corridor and factory stop imagery, open shutters and alternate city photos at 1920, 1280 and 390. Changed the map arc to clear Novo mesto, moved labels away from keyboard focus on the narrow grip and adjusted the compact tablet actions.

## Scope and evidence
- Six sections. A three-stop photographic service selector with draggable grip and topic-aware mail link. Four original reference marks and two manually paged customer excerpts. Office comparison with custom line drawings and a native supply disclosure. Three photographic disclosures. Interactive Slovenia map and city-specific email subject. Direct contact over the alternate facade and a registered-address footer.
- New group names throughout, including search metadata, to isolate the design from legacy published copy. Partner-editable Slovenian labels and text. All site media and both variable font families are local to src. No changes to guard, content client, NextSteps or actions. No publish, commit, sync or deployment.
- Number 040 438 629 and info@abc1.si from [Kontakt](https://abc-ciscenje.si/kontakt/). Registered ABC ČIŠČENJE d.o.o., Ulica Belokranjskega odreda 11, 8340 Črnomelj and 2014 from [AJPES](https://www.ajpes.si/podjetje/ABC_CISCENJE_d.o.o.?EnotaStatus=1&enota=578683). Older address omitted.
- CLAIM · [ABC](https://abc-ciscenje.si/) publishes the DARS, S.E.P., CGP and Zavod Republike Slovenije za zaposlovanje logos and the two closing sentences quoted verbatim from Maks G. and Tjaša R. Confirm attribution and permission for all six. No project or endorsement attached to the logos.
- CLAIM · Confirm [services](https://abc-ciscenje.si/storitve/) in the hero, shutters and comparison including rope work, floor coatings, ducts, textiles and gardens. Nationwide reach with four example towns, supervision, supply arrangements and night/weekend availability are [ABC’s own statements](https://abc-ciscenje.si/o-nas/). Only Črnomelj is a base.
- DEFAULT · Scope examples condensed from the [office article](https://abc-ciscenje.si/cistilni-servis-stanovanjskih-in-poslovnih-prostorov-abc/). A meeting about scope, size and when the building is empty is suggested. No promise of a fixed package.
- MISSING · Project photography, usage rights, certificates, hours, current disability-employment register status, discounts, pricing and mileage. Omit. No use of old counters or third-party historical jobs.
- STOCK · **Replace when real photos exist**. ABC's unverified website photography is illustrative throughout. Service images rope.jpg, corridor.jpg and hall.jpg, office desk.png, build.jpg, house.jpg, garden.jpeg, city views novo.png, koper.jpg, ljubljana.jpg, maribor.png and final window.png. Koper filename credits Ubald Trnkoczy, confirm licence. Source filenames and links in RESEARCH.md. No AI, fabricated people, job claims or before/after. Brand files abc-logo.png and cropped-logo-abc-tr-1.png are authentic. Local simplified Natural Earth public-domain outline via world-atlas 10m from the workspace's geography data, with approximate points and schematic curves.

### Round 2 · /tmp/abc-ciscenje-round-2
- Desktop full. More even pacing, clear hero and linked photo pair. The logo is in proportion but Next dev reports a sizing warning on the header's rounded dimensions.
- Desktop 01. No contact with helper or reference heading. All three stops separate from the worker. Remaining refinement is the logo warning.
- Desktop 02. The two task spreads are aligned. Details glyph now legible. The mint edge turns beside the photo.
- Desktop 03. Photo crop improved. Garden is still softer than kitchen due to the small source. Seek a higher-resolution original.
- Desktop 04. Maribor route passes directly behind Novo mesto. Shift the arc so there is no suggestion of a second destination.
- Desktop 05. Contact and footer intact. No material defect.
- Mobile full. More breathing room above hand and around worker photo at the end. All six sections distinct.
- Mobile 01. Helper clear, strong contrast. Focus outlines now clear the rope labels.
- Mobile 02. Quote height compact. Original SEP file looks softer than CGP, replace if ABC supplies higher resolution.
- Mobile 03. Long general title within available space. No clipped illustration. Plus is legible.
- Mobile 04. Stronger disclosures and readable overlaid copy. Garden remains the softest source.
- Mobile 05. As on desktop, separate the route from Novo mesto.
- Mobile 06. All five workers have space above the card in the full-page image. Taps aligned and footer clear.

## Verification
The following commands ran from platform, with site typecheck and build run inside sites/abc-ciscenje. Latest checks after the map and logo adjustments.

```
pnpm --filter @spletne/cli spletne lint abc-ciscenje
$ tsx src/index.ts lint abc-ciscenje
lint ok
pnpm typecheck
$ tsc --noEmit
pnpm build
$ next build
▲ Next.js 16.4.6 (Turbopack)
- Environments: .env.local
✓ Running next.config.ts took 39ms
- Experiments (use with caution):
  · serverActions

  Creating an optimized production build ...
✓ Compiled successfully in 437ms
  Running TypeScript ...
  Finished TypeScript in 3.1s ...
  Collecting page data using 7 workers ...
  Generating static pages using 7 workers (0/4) ...
  Generating static pages using 7 workers (1/4)
  Generating static pages using 7 workers (2/4)
  Generating static pages using 7 workers (3/4)
✓ Generating static pages using 7 workers (4/4) in 881ms
  Finalizing page optimization ...

Route (app)
┌ ƒ /
├ ƒ /_not-found
├ ƒ /api/revalidate
├ ƒ /gate
└ ○ /icon.png

ƒ Proxy (Middleware)

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

pnpm --filter @spletne/cli spletne check abc-ciscenje --port 3301
$ tsx src/index.ts check abc-ciscenje --port 3301
INFO  page-height: 3.9 screens at 1920px (4233px).
INFO  page-height-mobile: 5.7 screens at 390px.
check ok
```

### Round 3 · /tmp/abc-ciscenje-round-3
- Desktop full, tiles 01–05. The logo now uses its natural ratio and no longer triggers a warning (01 and 05). The desk spread retains the illustrated join (02). Garden remains the photo to replace (03). Selected route clears Novo mesto (04). No additional visual changes.
- Mobile full, tiles 01–06. Hero and header comfortably separated (01). The four marks and two views remain readable (02–03). The exterior crop and short shutters remain consistent (04). The yellow arc passes just under the edge of the Ljubljana label but leaves its point clear (05). Footer logo fits (06).
- Ran pnpm --filter @spletne/cli spletne shots abc-ciscenje --port 3301 three times. Each produced desktop-full and 01–05, mobile-full and 01–06 PNG files, copied to /tmp/abc-ciscenje-round-1, -2 and -3 respectively. Reviewed every tile and full capture.
- Interaction tests on the final code used the existing local preview on port 3002 after the separate dev server on 3301 could no longer acquire the lock. Left the user's server running. Additional screenshots in /tmp/abc-ciscenje-verify. No horizontal overflow at widths 360, 390, 768, 900, 1280 or 1920. Checked all hero stops with mouse, touch drag and keyboard including Home and End. Tested both quote directions, opening/closing the supplies answer, three shutters, all city selections and corresponding mail subjects. Reduced motion tested at 390 and 1920. Expanded workplace height 1040.36px at 1920 and 933.69px at 1280.
- Playwright output included Pass 1920, Pass 1280, Pass 390. No JavaScript exceptions or image sizing warnings in the final run. The platform's internal /__spl/t beacon received a local HTTP 404 in development bypass. No changes to the protected platform files. No production tracking test.

## Rounds 4 and 5 and independent reviews

Before round 4, axe flagged a mismatch between the rendered call text and the accessible name in the header and hero. Used the visible call text directly. Strengthened the mobile background behind the drag hint after checking contrast at 360px. Round 4 screenshots showed clear type and actions on desktop 01 and mobile 01. The critic flagged the misaligned photo seam at desktop 02 and the arc grazing the Ljubljana label at mobile 05. Aligned the photo and checklist columns and shifted only the mobile label before the next capture.

Both rounds used the existing server at http://localhost:3002/. Opened all 13 shots each time. In round 5 the new seam at desktop 02 and the spacing at mobile 05 are clear. Desktop 01 and mobile 01 retained the photo, rope and CTA. The logo rail and checklist on mobile 02 and 03 remain separated. Desktop 03 and mobile 04 retain readable folding panels and the softer garden photo. Desktop 04 keeps all the city labels separate from the highlighted route. Desktop 05 and mobile 06 show the final phone block with the workers visible. Both full-page layouts maintain the six section sequence. At 1920 the expanded office panel measures 1052px.

| Category | Round 4 | Round 5 |
|---|---:|---:|
| Specificity | 9 | 9 |
| Visual depth below the hero | 9 | 9 |
| Signature | 9 | 9 |
| Craft | 8 | 8 |
| Mobile | 9 | 9 |

Each critic saw only the screenshots, nine references, business name and audience. The last critic noted tight lettering on the headline, a short last line in the mobile caption and the drag hint's proximity to the bottom choice. The labels remain separate from the moveable grip at each stop. No verified job images were available to replace the kitchen, garden and scaffolding.

[Second rope stop](.shots/vrv-1280.png) · [Novo mesto](.shots/kraji-390.png) · [Open scope](.shots/pisarna-1280.png)

## Final local validation

Ran lint, site typecheck and build, followed by rendered checks against the existing preview at http://localhost:3002/. Verified the prior site's saved defaults do not override this design. Checked thirteen widths between 360 and 1920 for overflow, 44px controls, unavailable images, broken fragment targets and schedule copy. No failures. Axe checked the site header, main and footer at 360, 1280 and 1920. Since some backgrounds require manual contrast review, checked the screenshots and sampled text contrast separately. This is a local browser test. Live tracking, phone calls and production publishing were outside its scope.

~~~text
lint ok
$ tsc --noEmit
✓ Compiled successfully in 396ms
  Finished TypeScript in 1909ms ...
✓ Generating static pages using 7 workers (4/4) in 675ms
INFO  page-height: 3.9 screens at 1920px (4244px).
INFO  page-height-mobile: 5.7 screens at 390px.
check ok
abc-ciscenje legacy checks complete
axe 22 passed 0 failed [ 'color-contrast' ]
axe 22 passed 0 failed [ 'color-contrast' ]
axe 22 passed 0 failed [ 'color-contrast' ]
Page errors []
contrast sampled 1920 58 lines, review []
contrast sampled 1280 60 lines, review []
contrast sampled 360 73 lines, review []
~~~

Workspace typecheck passed. Workspace tests passed with 155 passed and 9 skipped. Protected files match the originals. [Desktop](.shots/desktop-full.png) · [Mobile](.shots/mobile-full.png) · [All three previews and scores](../../.shots/bespoke-review.html#abc-ciscenje). The captures are local and ignored by Git.

Before any later release confirm photo rights and claims, review existing admin edits and sync the approved schema. Check wildcard DNS at Spaceship, Vercel bot protection, AI bot denial and rate limits for POST /gate. Set the password in the admin only after approval.
