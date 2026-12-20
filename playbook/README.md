# Template track playbook

For micro companies where the chance of a sale is lower, or price decides.

**What is generic:** only the *choice of blocks*. Per vertical there is a menu of 9-10 blocks (`verticals/*.md`); each site gets the 5-7 that fit that business, not all of them. The admin fields (`sections.ts`) and the hard limits (`RULES.md`) are shared too, so the partner learns one editor and the check can measure every site.

**What is never generic:** the design, the design system, the hero device, the copy and the story. Each site is designed for that business and for its ideal customer, to help it sell. Every site needs a **wow factor**: one signature component or interaction that only fits this company (`WOW.md`). A plain, tidy, interchangeable page is a failed build, even if every check is green. Two sites from this track must not look like the same studio made them.

The bespoke track (big, well-funded clients such as Commex) is separate and unchanged: long per-site `MASTER-PROMPT.md`, higher price. Nothing here applies to it, except that its limits are now `RULES.md` too when it is next reworked.

## Flow (about two prompts per company)

| Step | Who | What |
|---|---|---|
| 1 | Claude + research agents, `prompts/1-research.md` | Input: company name (+ URL if known). Agents crawl and research (own site, Facebook, registry, competitors, customer motives), collect the real photos, fill `RESEARCH.md` + `POSITIONING.md`. Claude **picks 6 sections** from the menu, names 2 backups, proposes the wow component and writes `BRIEF.md` with the final **Slovenian** copy. |
| 2 | Partner | Reads only `BRIEF.md`. Crosses out the weakest section, optionally promotes a backup or asks for "one more of your own choice", fixes facts. |
| 3 | Claude, `prompts/2-build.md` | Scaffold `sites/<slug>`, build, run `spletne lint` + `spletne check` + typecheck + build, write `HANDOFF.md`. Stop and report. |

Why the backups: dropping a generic section and adding a specific one is what makes the copy feel like *their* company. It costs the partner one decision, not a rewrite.

## Files

- `CODEX.md`: the required runbook when Codex builds (preflight, staged agents, screenshot review). `references/`: the visual bar.
- `RULES.md`: every hard limit. Enforced by `spletne check <slug>` where it can be measured.
- `verticals/<trade>.md`: the section menu for one trade (`cleaning.md`). Building, painting, stonework etc. become new files here, not new playbooks.
- `WOW.md`: how to get a signature component inside the limits.
- `RESEARCH.template.md`, `POSITIONING.template.md`, `BRIEF.template.md`: short, fill-in.
- `prompts/`: the two prompts, ready to paste.
- Text schemas: `packages/content/src/sections.ts` (shared admin fields per section).
- Reference build: `sites/suprima` (first template site; copy its structure, not its look).

## New company, concretely

1. Run prompt 1. Review `BRIEF.md`.
2. Run prompt 2. Review the preview and `HANDOFF.md`.
3. `spletne sync-schema <slug>` once admin credentials are set, then the partner polishes text in the admin.
