# Building sites with Codex

Read this whole file before any site work, then follow the steps in order. It adds to `CLAUDE.md`, `README.md`, `RULES.md` and `WOW.md`; it does not replace them.

Why it exists: an earlier batch was built in 6-11 minutes per site, without one rendered page ever being looked at, and was rejected as generic. Passing checks is not the goal. A site the client would proudly show is.

## 0. Preflight (before anything else)

```bash
pnpm --filter @spletne/cli spletne doctor --url <client site>
```

Any `FAIL`, or `listen EPERM` when the CLI starts, means the sandbox has no network access. **Stop and tell the user.** Do not build, do not write substitute scripts, never report a site with "rendered checks pending".

## Reading instructions

Never cap output below the size of the file. If a tool result says it was truncated, read the file again in parts until you have all of it. Read every playbook file, not a summary of them.

## Orchestration

- One builder per company. Spawn every agent **with a fresh context** (no forked history): a repo tour in its window crowds out the design work.
- Give each agent a self-contained brief: company, URL, slug, port, files to read, deliverables, the gate it must pass. Assign each builder a different font pair and palette direction so parallel sites cannot converge.
- The orchestrator checks each gate itself by opening the files and images. An agent's "done" is not evidence.

## 1. Research (two agents per company)

`prompts/1-research.md`. Gate, all required:

- `RESEARCH.md` and `POSITIONING.md` with every heading of their templates filled or marked MISSING.
- The client's **logo file** and every real photo on their site and profiles downloaded to `research/assets/`, each one opened with `view_image`. A name-and-URL list is not research.
- A download that fails is retried another way and reported. It is never silently replaced by a drawn mark or a generated photo.

## 2. Design direction (builder, before any code)

1. Open every image in `references/`. `good-*` is the bar for depth and specificity; `rejected-*` is what failure looks like. Do not copy their layouts.
2. Read `src/components` and the CSS of two finished sites (`nubes`, `cistilni-servis-eu`) to see how much goes into one section.
3. Sketch three different signature components from the client's real material. Pick one and say why the other two lose.
4. Write `BRIEF.md` with a **section table: purpose · layout · visual element · interaction**. "Heading plus text columns" or "list with ruled lines" is not a visual element. Each section after the hero needs its own device: photo treatment, price or scope table with structure, drawn diagram, map, comparison, logo wall, explorer.
5. Name the palette (from their logo), type pair, shape language and the one motif that recurs through section edges, icons and details.

## 3. Build

`prompts/2-build.md`. Real photos first. Generated images only where the client has none, flagged in `HANDOFF.md`, and never as their logo, team, vehicles or work.

## 4. See and fix (at least two rounds)

```bash
pnpm --filter @spletne/cli spletne shots <slug> --port <port>
```

Open **every tile** in `sites/<slug>/.shots/` with `view_image`, desktop and mobile. For each tile write down what is wrong before changing anything. Ask:

- Would this screen be identifiable as this company with the logo removed?
- Is there something to look at, or only text on a flat colour?
- Empty space, weak hierarchy, misalignment, cramped or stretched mobile layout, broken or soft images?
- Does it look like the section above it?

Fix, shoot again, look again. A round with no defects found on the first build means you did not look closely enough.

## 5. Fresh-eyes review

Spawn a critic with a fresh context. Give it only the shot files, the `references/` images and the client's name and audience; no code, no brief, no builder's explanation. It scores 1-10: specific to this client · visual depth below the hero · signature component · craft (spacing, type, alignment) · mobile. It lists the fixes. **Any score under 8 goes back to the builder.** Record the scores in `HANDOFF.md`.

## 6. Done

`spletne lint`, `pnpm typecheck`, `pnpm build`, `spletne check`, step 4 completed, step 5 passed. The check's `logo` and `text-only-sections` rules are a floor: do not satisfy them by adding empty boxes.

## Also avoid (habits of the earlier good sites; do better)

The same small eyebrow label over a two-tone heading in every section, rows of pill chips as filler, and an identical closing contact band.

## Kick-off prompt (for the person)

> Follow `platform/playbook/CODEX.md` to build template-track sites for: <company + URL>, <company + URL>. Run the preflight first and stop if it fails. One research pair and one builder per company, fresh context each. Show me each site's screenshots and critic scores before you call it done.
