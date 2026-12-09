Build `sites/<slug>` from the approved `BRIEF.md` (partner's edits are final). Template track. Read `playbook/RULES.md` and `playbook/WOW.md` first.

1. Scaffold (copy `templates/scaffold`, or `spletne new-site` if admin credentials exist). Compose `content.ts` from the shared schemas in `@spletne/content` (`sections.ts`; add a bespoke section schema when the wow component needs its own fields). Defaults = the brief's Slovenian copy, verbatim.
2. Design: a design system made for this company (palette, type, shapes, motif), distinct from every other `sites/*`. Build the **wow component** from the brief. Real photos first (graded to fit), stock only as a flagged fallback. Header = logo + call button. No forms, no nav menu. Every section `<section data-section="…">` in `<main>`.
3. Run, in order, and fix until clean: `spletne lint <slug>` · `cd sites/<slug> && pnpm typecheck && pnpm build` · `spletne check <slug>`. Look at desktop (1920, 1280) and mobile (390) screenshots yourself. If it looks like a plain template, it is not done.
4. Write `HANDOFF.md`: what is on the page, the wow component, MISSING, DEFAULT, company CLAIMS, stock/stop-gap images, differences from the brief, real check output.
5. Stop and report. No commit or push unless asked.
