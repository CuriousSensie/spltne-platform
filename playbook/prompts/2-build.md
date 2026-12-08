Build `sites/<slug>` from the approved `BRIEF.md` (partner's edits are final). Template track.

1. Scaffold (copy `templates/scaffold`, or `spletne new-site` if admin credentials exist). Compose `content.ts` from the shared schemas in `@spletne/content` (`sections.ts`); defaults = the brief's copy.
2. Design: logo colours, free layout, distinct from the other `sites/*`. Header = logo + call button. No forms, no nav menu. Every section `<section data-section="…">` in `<main>`.
3. Run, in order, and fix until clean: `spletne lint <slug>` · `cd sites/<slug> && pnpm typecheck && pnpm build` · `spletne check <slug>`. Look at desktop and mobile screenshots yourself.
4. Write `HANDOFF.md`: what is on the page, MISSING, DEFAULT, company CLAIMS, stop-gap images, differences from the brief, real check output.
5. Stop and report. No commit or push unless asked.
