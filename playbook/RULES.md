# Rules for template-track sites

Source: the partner's brief of 3 Dec 2026 (`h-20.docx`). These sit **on top of** `CLAUDE.md` (platform rules: gate, NextSteps, content.ts, no secrets...). If they disagree, the stricter rule wins; log it in `HANDOFF.md`.

## Size and length (measured by `spletne check`)

| Rule | Limit | Notes |
|---|---|---|
| h1 | ≤ 64px | Smaller is fine, never larger. |
| Sub-headings | h2 ≤ 40px, h3 ≤ 28px | h-20 says "subheadlines ≤ 48px"; we keep the stricter 40 from `CLAUDE.md`. |
| All other text | ≤ 18px | Includes phone numbers, buttons, stats. A big number needs to be a heading (≤ 28px) or stay 18px. |
| Section height | ≤ 1080px at 1920 and 1280 wide | Exception only with `data-tall="<reason>"` on the section, for something that truly sets the company apart (e.g. Commex's work-at-height presentation). Never for references, features or process. |
| Sections | ≤ 7 including the hero | Header, footer and the shared NextSteps block are not sections. Aim for 6, expect to drop one. |
| Page height | ≤ 8 screens at 1920×1080 (8640px) | NextSteps block excluded. |
| Mobile | warn above 14 screens at 390×844 | Informational. |

Mark every section `<section data-section="name">` inside `<main>`; the check measures those.

## Floor (also enforced by `check`)

- The client's own logo file as an `<img>` in the header. `data-wordmark="<reason>"` on `<header>` only if they have none.
- At most 2 text-only sections (no 64px+ image or drawing, no control, fewer than 4 boxed surfaces). This is a backstop, not a target.

## Content

- **No forms.** No `<form>`, `<input>`, `<textarea>`, `<select>` outside the shared NextSteps block. Contact is `tel:` and `mailto:` links. A contact form is an extra the client can order.
- **Skip scheduling widgets and sample calendars.** If timing matters to the customer, describe agreed hours or frequency in the service copy.
- **Header**: logo + one "call" button. No navigation menu (≤ 2 links).
- **Never** the phrase "Free Quote" (the check also rejects the Slovenian "brezplačna ponudba / brezplačen ogled").
- Short, clear sentences. If the company's own site has substantial good copy, reuse its wording (shortened). No sentence or meaning repeated across sections without a reason.
- **Facts only from the company's own site, brochures, registries and sources tied to the company.** No invented reviews, certificates, years, clients, numbers or results. Self-claims are allowed when attributed to the company's own site; log them in `HANDOFF.md` ("company's own claims, confirm"). A number the company shows without any basis (e.g. "5-star rating") is left out.
- **Missing information**: leave it off the page (hide the field or section), and list it under `MISSING` in `HANDOFF.md`. Nothing visible says "MISSING" on a client preview, and no lorem or dead links ship (`CLAUDE.md`).
- Default content is allowed where the company's real process is unknown (e.g. 3-step "how it works"). Mark it `DEFAULT` in `HANDOFF.md`.
- **Slovenian only, written natively.** All copy is composed in Slovenian from the start (formal "vi" unless the brief says otherwise). Never draft in English and translate. Admin field labels stay English.
- **Quotes / testimonials: use them when the company shows them on its own site or Facebook**, verbatim, with the name or company exactly as they give it. Never write or "improve" one.
- **Copy sells for this business**, it is not a description of it. It answers: who is the ideal customer, why this company and not the alternatives (another cleaning firm, an in-house cleaner, doing it yourself), what they are proud of, certificates and standards they hold, how good the work is (proof, not adjectives), where they operate. Every claim is a fact, a company CLAIM (logged) or left out.

## Images

1. **The company's own real photos first** (their site, Facebook, brochures): work, team, vehicles, premises. Reuse as many as are good enough, cropped and graded to fit the design. A real photo beats a prettier fake.
2. If real photos run short: hyper-realistic AI-generated images made for this company, if an image generator is available.
3. If still short: stock photos are allowed as a **fallback**, never as the first choice and never from other companies' sites. Stock that the company itself uses on its site counts as stock. Flag every stock image in `HANDOFF.md` as "replace when real photos exist".
4. Never present a stock or generated image as the company's own work (no fake before/after, no fake team).
- Imported from `src/assets` (platform rule); alt text in `content.ts`.
- Reference logos on the company's own site are the company's claim: list them in `HANDOFF.md`.

## Design

- Colours from the logo plus complementary shades.
- Reads as a professional agency site, not a template: custom design system per site (palette beyond the logo's raw colours, type pairing, spacing rhythm, shapes, motion), designed for this business's ideal customer.
- **One wow component per site** (`WOW.md`), inside the limits above. Vary composition, hero device and section rhythm between sites.
- Concise, conversion-focused copy.

## Preview safety (platform)

- `noindex` always (the check verifies it).
- No requests to other origins (fonts, analytics, images): the check verifies it.
- No legal text or links.
