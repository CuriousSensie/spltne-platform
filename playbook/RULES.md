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

## Content

- **No forms.** No `<form>`, `<input>`, `<textarea>`, `<select>` outside the shared NextSteps block. Contact is `tel:` and `mailto:` links. A contact form is an extra the client can order.
- **Header**: logo + one "call" button. No navigation menu (≤ 2 links).
- **Never** the phrase "Free Quote" (the check also rejects the Slovenian "brezplačna ponudba / brezplačen ogled").
- Short, clear sentences. If the company's own site has substantial good copy, reuse its wording (shortened). No sentence or meaning repeated across sections without a reason.
- **Facts only from the company's own site, brochures, registries and sources tied to the company.** No invented reviews, certificates, years, clients, numbers or results. Self-claims are allowed when attributed to the company's own site; log them in `HANDOFF.md` ("company's own claims, confirm"). A number the company shows without any basis (e.g. "5-star rating") is left out.
- **Missing information**: leave it off the page (hide the field or section), and list it under `MISSING` in `HANDOFF.md`. Nothing visible says "MISSING" on a client preview, and no lorem or dead links ship (`CLAUDE.md`).
- Default content is allowed where the company's real process is unknown (e.g. 3-step "how it works"). Mark it `DEFAULT` in `HANDOFF.md`.
- Slovenian, formal "vi", unless the brief says otherwise.

## Images

1. The company's own photos, if they are real photos of their work.
2. Otherwise hyper-realistic AI-generated images made for this company.
3. Never stock photos or pictures from other sites. Stock found on the company's own site is still stock: use it only as a stop-gap, flag it in `HANDOFF.md`, and replace it.
- Imported from `src/assets` (platform rule); alt text in `content.ts`.
- Reference logos on the company's own site are the company's claim: list them in `HANDOFF.md`.

## Design

- Colours from the logo plus complementary shades.
- Reads as a professional agency site, not a template. Vary composition, hero device, section rhythm and type pairing between sites.
- Concise, conversion-focused copy.

## Preview safety (platform)

- `noindex` always (the check verifies it).
- No requests to other origins (fonts, analytics, images): the check verifies it.
- No legal text or links.
