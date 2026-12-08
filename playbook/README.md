# Template track playbook

For micro companies where the chance of a sale is lower, or price decides. Standardise **content and process**, not appearance: the same section menu, data fields and rules on every site; layout, colour and composition are free. Two sites from this track should not look like the same studio made them.

The bespoke track (big, well-funded clients such as Commex) is separate and unchanged: long per-site `MASTER-PROMPT.md`, higher price. Nothing here applies to it, except that its limits are now `RULES.md` too when it is next reworked.

## Flow (about two prompts per company)

| Step | Who | What |
|---|---|---|
| 1 | Claude, `prompts/1-research.md` | Input: company name (+ URL if known). Crawl, fill `RESEARCH.md`, collect photos, **pick 6 sections** from the vertical's menu, name 2 backups, write `BRIEF.md`. |
| 2 | Partner | Reads only `BRIEF.md`. Crosses out the weakest section, optionally promotes a backup or asks for "one more of your own choice", fixes facts. |
| 3 | Claude, `prompts/2-build.md` | Scaffold `sites/<slug>`, build, run `spletne lint` + `spletne check` + typecheck + build, write `HANDOFF.md`. Stop and report. |

Why the backups: dropping a generic section and adding a specific one is what makes the copy feel like *their* company. It costs the partner one decision, not a rewrite.

## Files

- `RULES.md`: every hard limit. Enforced by `spletne check <slug>` where it can be measured.
- `verticals/<trade>.md`: the section menu for one trade (`cleaning.md`). Building, painting, stonework etc. become new files here, not new playbooks.
- `RESEARCH.template.md`, `BRIEF.template.md`: short, fill-in.
- `prompts/`: the two prompts, ready to paste.
- Text schemas: `packages/content/src/sections.ts` (shared admin fields per section).
- Reference build: `sites/suprima` (first template site; copy its structure, not its look).

## New company, concretely

1. Run prompt 1. Review `BRIEF.md`.
2. Run prompt 2. Review the preview and `HANDOFF.md`.
3. `spletne sync-schema <slug>` once admin credentials are set, then the partner polishes text in the admin.
