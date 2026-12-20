# Servokom · bespoke preview · a section through the finish

## 0. Working boundary

Replace the old single page and its visual system under sites/servokom. Keep the scaffold, proxy, runtime environment, revalidation, gate and next-steps wiring intact. Keep dynamic rendering and Slovenian language. No change to dependencies, control plane or live data. Keep the shared NextSteps last in the root layout. No forms in the design. Keep robots noindex, nofollow, nocache. No legal copy, trackers, cookies, embedded maps, remote fonts or image URLs. Do not run sync-schema, stage, commit or deploy.

Use the accompanying BRIEF.md as the final Slovenian script. RESEARCH.md and POSITIONING.md supply evidence. The partner edits in English. Put every visitor-facing word, including metadata, diagram labels, aria text, image descriptions, controls and footer in the content schema, with a new group per section to avoid collisions with the earlier design's saved copy. Resolve through getContent in Server Components. Use descriptive section fields for fixed diagram parts so reordering text cannot silently detach an operation from its drawing. Pass typed values to the small interactive components.

## 1. Audience and goal

A caretaker is pricing the renewal of corridors at a public institution. The floors are due for something more thorough than routine cleaning. Their questions are practical. Will the previous coating come off? Will the team vacuum up the solution? How many coats? What else could they arrange while talking to the same company? Show the answers in the first screen. Make it easy to call with an approximate area and type of surface.

A second reader looks after a production hall. Clarify whether fixtures, the line and industrial flooring can be handled as separate jobs. Help a third reader with their windows, including removal and refitting of blinds. The conversion is a direct conversation with Servokom. Avoid artificial urgency, promises on cost or availability, and arbitrary category counts.

## 2. Evidence and omissions

- [Contact](https://servokom.si/kontakt/) and the AJPES record in RESEARCH.md give the registered name, 041 459 077 (+38641459077), info@servokom.si and Ulica Maksima Sedeja 9, 4226 Žiri. Registration year 2008. Use Žiri as the base only. Keep the number live in the header.
- The company's own [service catalogue](https://servokom.si/storitve/) §8 applies to PVC, linoleum and vinifleks only. Removal by machine, wet vacuuming, rinse, two or three fresh coats, smoothing, High Speed polishing. Keep that qualification adjacent to the diagram.
- §§1 and 2 include elevated glazing, Kopelit, frames, sills and removing/refitting Venetian and vertical blinds. §§3 and 5 include degreasing, industrial floor maintenance, production lines, wall and ceiling coverings, installations and removing/refitting lights.
- §§7, 9 and 10 distinguish textile, stone and parquet/laminate procedures. Avoid applying the coat count to those. Use a short, precise selection, omit kitchen and car interiors from this commercial page.
- [2020, page 16](https://www.knjiznica-skofjaloka.si/wp-content/uploads/2020/04/Program-dela-KIT-2020.pdf#page=16) and [2024, page 17](https://www.knjiznica-skofjaloka.si/wp-content/uploads/2024/03/Program-dela-in-povzetek-FN-2024.pdf#page=17) are work plans. Cite their author in full and identify the Žiri location. No client logo, words of endorsement, continuous service period, current contract or attribution of specific tasks to the library.
- [Homepage](https://servokom.si/) mentions the historical Excellent SME business award. Leave it out. Current validity unknown. Neither Kiehl nor TASKI is established as an endorsement. No ratings, cleaning certifications, service radius, opening hours, fees or fictitious turnaround.
- Old site's problems to fix include two competing primary headings, a telephone number that needs copying, and eleven unprioritized services burying the best evidence. The old preview underplayed the company's logo and turned floors into anonymous swatches. Retire its marks, fonts and imagery.

## 3. Direction and design review

A richly printed operator's manual for the company. The person's first view should be the entire machine in contact with a luminous layer, a tangible reason for all the color. Let the equipment and deconstructed surfaces dominate. Use **one** continuous perspective and a sharply resolved working edge. Keep the world human in scale through the raised blind cord, chain links, bookmark and contact slip.

A material picker would duplicate the old preview. Instead the cross-section has different physical states and the central industrial panorama is fully readable at rest. The reference pages set the expected resolution of individual illustrations and phone-specific composition. Avoid repeating their scallops, cut corners, ruler, elevator, sticker collage, two-tone headings or CTA cards. Use shape, depth and sequence to guide the eye.

### 3.1 Visual tokens

- Deep water #06253B for shadows and hero. Marine #0C4666 for displaced floor edges and steel. Spray #56C9ED from the logo for glass, reflections and section transitions. Leaf #60C500 for small highlights with signal lime #ABF448 for actionable surfaces against deep blue. Ice #EBF8FB for paper and cool contrast. White enamel and silver neutrals from the machine. Natural wood and mineral colors only in the matching section. Maintain AA contrast.
- Big Shoulders variable display, bold to black for headings with tighter leading, use sentence case on secondary titles to retain diacritics and local warmth. Public Sans for reading, labels, numerals and controls. Self-host both Latin and extended Latin files with OFL notices. Check Žiri and Čiščenje. Desktop sizes 64/40/26/17, mobile 44/34/24/16. Smaller utility text where needed. No fake heading markup.
- The oval polishing track is the unifying motif. Draw interrupted elliptical arcs that catch the light across the dark and pale fields. Repeat on the floor edge, the inspection rings of the material diagrams and rounded ends of actions. Cyan offset strokes and a dark fine hatch for shadow. Avoid meaningless instrumentation and endless tiny labels.
- Center a roughly 1220px working area with fluid gutters down to 18px. Use broad vertical breathing space on large widths with smaller intervals inside keyed descriptions. Alternate a large fragment, full-width illustrated spread and compact physical objects. Avoid a grid of identical cards.

### 3.2 Motion and interaction

- No autoplaying carousel or scrolling effects. One coordinated settling motion on the floor, a controlled glint on final polish, smooth blind lift. Use transforms and opacity on nested groups around local origins. Keep diagram extents stable and buttons reachable throughout.
- Buttons use native keyboard activation and obvious 44px+ targets. Provide active pressed states, contrasting focus and a polite text update. Include arrow keys for the ordered process. No state should depend on color alone. Honor reduced motion with immediate transitions and no ambient animation. No hover-only information.
- Show the opening diagram on first render. Its visible text and descriptive caption explain what the figure depicts. Keep primary contact links and all static service descriptions available even before hydration. Hide absent optional contact links.

## 4. Composition and content

### 4.0 Header, metadata and footer

Import the actual logo from research/assets/servokom.png at natural ratio onto a dark header in the same color family as the hero. Use the real app icon. One tel button, no navigation. Include keyboard skip link before header. Metadata from the new content group. Footer with registered name and small accessible return link. Keep the platform block separate.

### 4.1 The cutaway

From the left, set location and registry line with a small motif. Set the headline over two or three bold white lines and the short lead. The call action carries the real number, beside a quieter email link. Let the right half and more of the composition be a coherent technical illustration. The polisher handle rises into the upper right, the wide disc meets a reflective stack of suspended cyan films, a textured flecked base, a contact shadow and elliptical traces. Two transparent coats demonstrate the range. Leader marks point to the machine, coatings and base. Place the four stage selectors and the current caption directly beneath, visually part of the same spread.

1. Stripping removes a visibly scuffed amber-gray film, with a partially cleared sweep and a bare substrate.
2. Wet vacuum and rinse are indicated by water droplets, ripple traces and sweeping clean area.
3. Initial selection. Floated coats catch angled streaks of light above the base, with an explicit two-to-three label. Machine in position above.
4. Smoothing and High Speed polishing. Seat the coats together and lower the machine, with a single bright moving reflection.

Switch between arbitrary stages without accumulating stale timers. Keep the explanatory text tied to selection. On a phone keep contact above the complete diagram. Move labels as needed to maintain an unclipped silhouette. Use a 2×2 layout of clear process buttons with the description directly adjacent.

### 4.2 Window scope

Light field, generous illustration on the left with a cast shadow, pale cyan layered glass, individual extruded slats, cord, frame and protruding sill. Reflect the geometry of an industrial window behind the slats. Raise the blind via the named action and let it concertina near the top of the window. Restore with the same control. Keep service copy independent so the button is optional. On a phone place the action next to the image. Preserve the distinction between the interactive analogy and actual removal and refitting.

### 4.3 Industrial hall

Compose an original cut section through the factory using angular roof bays, hanging lights and cables, ribbed walls, vent grilles, a production machine and a long roller bed. Mark the three areas A/B/C with readable high contrast markers. Let the illustration sit above corresponding keyed explanations on a wide spread. Use a full-width drawing on small screens with enlarged markers and a vertical legend. Never imply this is an actual Servokom customer.

### 4.4 Other surface treatments

Prepare three inspection views with visible grain, joinery and weave under interrupted concentric rings. Keep the artwork specific to stone, parquet and textile, each adjacent to its own treatment. Pose one simple question, then present the methods in parallel without a motorized selector. No buried descriptions. Preserve the connection between figure and text on mobile.

### 4.5 Local reference

Illustrate a shelf with grouped books, two horizontal volumes and a folded bookmark. Give the two work plans years and page numbers as real editable text. Treat the books as abstract illustrations. Use the actual library name and wording from the brief. Avoid an imitated official document or seal. In the same composition mention the practical point about taking on a single location. Mobile reading order should place the sources close to their attribution.

### 4.6 Closing contact

Use the client's original water and leaves from bg-top.jpg as a decorative background scaled to retain the ripples. Use a visually detachable perforated slip for the address and direct actions. Support local contact download as a vCard with an escaped name, normalized number, email and address. No collection, storage or outbound service. The contact prompt helps the caller prepare and avoids proposing a schedule.

## 5. Asset handling

Official PNG and favicon are primary. The decorative image is a legacy stock asset, credit internally in HANDOFF. Use the unbranded technical artwork as an optimized transparent WebP through next/image. Its generated origin and full prompt belong in HANDOFF. No synthetic staff, work, vehicle or before/after. Use responsive sizes and reserve space for all imported media. Compile every asset through src. Use SVG for the surface mechanisms and linework. Avoid repeated expensive full-page filters.

## 6. Verification and handoff

1. Validate each section has data-section, total six, all ≤1080px high on desktop, total ≤8640px. Header has no more than two links. Check type caps 64/40/28/18. No horizontal scroll at 360px.
2. From platform run pnpm --filter @spletne/cli spletne lint servokom, then pnpm typecheck and pnpm build inside sites/servokom. Run spletne check servokom --port 3303 with the same CLI filter. Fix failures.
3. Run spletne shots servokom --port 3303 twice with visual review and correction between rounds. Inspect full page and every desktop/mobile tile, note defects by tile before making changes. Inspect both desktop target widths. Exercise process states, blind, keyboard navigation, reduced motion, call and email links, exported contact and phone layout.
4. Write real evidence, differences, defaults, missing facts, claims, origins, open questions, measured results and visual review in HANDOFF.md. Send the shots for independent scoring before calling the design complete.
