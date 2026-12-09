# BRIEF: Suprima (slug `suprima`), v2 for partner review

Sources: `RESEARCH.md` (company, registry, photos) and `POSITIONING.md` (market, alternatives, phrases). Copy below is written in Slovenian and lives in `src/content.ts`.

## Who this is for
The buyer is a **property manager (upravnik) or an office/shop owner in Dolenjska** who has been let down before or does not know what they are paying for. Their questions: *What exactly gets done? How often? Can I check it? Is it someone local I can phone?* Alternatives they weigh: a bigger firm from Ljubljana (cheaper per hour, further away), an in-house cleaner (sick leave, supplies, cover), doing it themselves.

## What Suprima can honestly say (all VERIFIED or attributed to their own site)
- Novo mesto firm, registered since **1 Oct 2016** (AJPES/Bizi), owner Simon Judež s.p. · Dolenjska "in širše" (CLAIM)
- Redno čiščenje (dnevno, tedensko, mesečno) and generalno čiščenje (po obnovi/selitvi, pomladansko, posebni prostori, po dogodkih, strojno enkrat letno): their own task wording
- "Spoštujemo roke in obljube", prilagodljivost, okolju prijazni izdelki (CLAIMS from their site)
- 10 reference logos (CLAIM, permission unknown)
- **Not used:** "7 let" (registry says 10), "5 zvezdična ocena", "najboljši", "vrhunske storitve", any certificate (none found), any testimonial (none exists), prices, hours.

## Positioning (one line)
"Čisto po dogovorjenem planu": a local firm that shows you, task by task, what is cleaned and how often.

## Sections (6 of the menu of 10)
| # | Section | Why it earns its place |
|---|---|---|
| 1 | **Hero** | Promise (plan), who it is for (chips from their own customer list), one action (call). |
| 2 | **Plan čiščenja** (wow, replaces Services + How it works) | Answers "what exactly gets done?" with their real task wording, as a checklist that ticks itself. |
| 3 | **Zakaj Suprima** (4 pillars + the one real photo) | Why-us from their own values, no superlatives. |
| 4 | **Kje delamo + reference** | Where (Novo mesto, Dolenjska), registry year, 10 logos as the claim they are. |
| 5 | **FAQ** (5 questions) | The buyer's objections, answered only with facts we have. |
| 6 | **Kontakt** | Phone, e-mail, address; no form. |

**Backups:** A) *Kako poteka* (3 default steps: povejte, ponudba, čiščenje; kept out because the company states no process) B) *Zemljevid Dolenjske* with distances from Podbreznik (needs the real list of towns).
**Dropped from v1:** separate "How it works", the "7 let" fact, the old blue/aqua gradient look.
**Partner:** cross out one, promote a backup, or ask for "one more of your own choice".

## Look: design system "Prima"
- **Idea:** an inspection sheet. A checked-off plan is the motif (tick marks, ruled rows) with the bubbles from their own brand graphic as the playful counterpoint.
- **Palette:** ink navy `#0c1633` · logo blue `#2f4a9a` · bubble aqua `#bde8f0` on paper `#f4f8fb` · glove yellow `#f6c92b` (only for the call button) · tick mint `#4fdcae` (only on dark).
- **Type:** Fraunces (warm serif, italic emphasis in blue) + Instrument Sans (body); self-hosted.
- **Hero:** left promise + chips + call; right an arched photo with bubbles and a stamp "od 2016".
- **Different from the other sites:** dark navy "plan" section as the centre of gravity, ruled-sheet cards, serif-italic headlines.

## Wow component: "Plan čiščenja"
Dark section. The visitor taps **Dnevno / Tedensko / Mesečno / Generalno**. A paper checklist shows that frequency's real tasks (their wording) and the ticks fill in one by one with a progress count "5 od 5 opravljeno"; it plays when scrolled into view. Works without JavaScript (all ticked), keyboard accessible, respects reduced motion, nothing from other origins. On mobile the tabs become a horizontal row above the sheet.

## Copy
See `src/content.ts` (final Slovenian, one source of truth). Headline: **"Čisto po dogovorjenem planu."**

## Images (real first)
1. **Real:** the only real photo (staff jacket and van, B&W, 540px) is shown small in "Zakaj Suprima", framed and graded. Needs the client's OK (a person is in it).
2. **Stock fallback (flagged):** blue spray bottle and yellow gloves from their own site's media library, used in the hero. The generated/real replacement should follow once they send photos. No AI generator is available here.
3. No people stock photos (never as "their team"). Reference logos are theirs (claims).

## MISSING / DEFAULT / CLAIM
- **MISSING:** opening hours, towns served, headcount, certificates, testimonials, insurance, response time, prices, product/equipment names, vector logo, more real photos.
- **DEFAULT:** none on the page now (the 3-step process is a backup, not shown).
- **CLAIM (their own site, confirm):** "po celi dolenjski regiji in širše", "Spoštujemo roke in obljube", eco products and modern equipment, strojno čiščenje, the task lists, the 10 reference logos.
- **Registry fact:** "od leta 2016" comes from AJPES, the old site says "7 let".
