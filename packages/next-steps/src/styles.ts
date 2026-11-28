/**
 * Self-contained styles for the block, in the look of the marketing site (midnight ink, light Inter Tight headings with
 * an italic Instrument Serif accent, pill buttons, deep rounded cards). Everything lives under `.spl-next` with class
 * names of its own (no element selectors) and sets every property a site's global CSS could change, so the block is
 * the same on every preview and clearly reads as ours, not as part of the client's design.
 */
export const STYLES = `
html:has(.spl-dialog[open]) { overflow: hidden; }
.spl-next, .spl-next *, .spl-dialog, .spl-dialog * { box-sizing: border-box; }
.spl-next {
  --ink: #04101e; --deep: #0a1e33; --mist: #b8c9d8; --foam: #eef3f6; --coral: #ff8a7a; --mint: #7fe0b0;
  --sans: var(--spl-sans-a), var(--spl-sans-b), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  --serif: var(--spl-serif-a), var(--spl-serif-b), ui-serif, Georgia, serif;
  position: relative; isolation: isolate; overflow: hidden; background: var(--ink); color: var(--foam);
  padding: clamp(3.5rem, 8vw, 7rem) 1.25rem; border-top: 1px solid rgb(238 243 246 / .12);
  font: 400 1rem/1.5 var(--sans); letter-spacing: 0; text-align: left; text-transform: none; -webkit-font-smoothing: antialiased;
}
/* The marketing site's ocean streaks, as static CSS: soft light beams over midnight ink, plus a fine grain. */
.spl-next::before { content: ""; position: absolute; inset: 0; z-index: -2; pointer-events: none;
  background:
    radial-gradient(60% 80% at 8% 0%, rgb(79 127 159 / .38), transparent 70%),
    radial-gradient(50% 70% at 100% 100%, rgb(15 47 74 / .9), transparent 70%),
    repeating-linear-gradient(115deg, transparent 0 46px, rgb(184 201 216 / .05) 46px 48px, transparent 48px 120px),
    linear-gradient(180deg, #04101e, #07172a); }
.spl-next::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: .42; mix-blend-mode: soft-light;
  background-image: repeating-radial-gradient(circle at 24% 36%, #0000 0 1px, #ffffff05 2px), repeating-linear-gradient(115deg, #0000 0 4px, #02080f06 5px); background-size: 5px 5px, 7px 7px; }
.spl-next .spl-wrap { max-width: 96rem; margin: 0 auto; display: grid; gap: clamp(1.5rem, 3vw, 2.5rem); padding-inline: clamp(0rem, 3vw, 3rem); }
.spl-next .spl-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1rem; }
.spl-next .spl-label { display: inline-flex; align-items: center; gap: .6rem; margin: 0; font-size: 11px; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; color: var(--mist); }
.spl-next .spl-label svg { width: 1rem; height: 1rem; flex: none; }
.spl-next .spl-badge { display: inline-block; margin: 0; padding: .3rem .9rem; border-radius: 999px; box-shadow: inset 0 0 0 1px rgb(238 243 246 / .22); background: rgb(238 243 246 / .06); color: var(--foam); font-size: .8125rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.spl-next .spl-badge[data-warn="true"] { background: rgb(255 138 122 / .14); box-shadow: inset 0 0 0 1px rgb(255 138 122 / .55); color: #ffb3a8; }
.spl-next .spl-grid { display: grid; gap: 1rem; }
@media (min-width: 900px) { .spl-next .spl-grid { grid-template-columns: 5fr 7fr; gap: 1.25rem; align-items: stretch; } }
.spl-next .spl-card { display: grid; align-content: start; gap: 1.1rem; margin: 0; padding: clamp(1.5rem, 3.4vw, 2.5rem); border-radius: 1.75rem; background: var(--deep); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .1); color: var(--foam); }
.spl-next .spl-card--go { background: var(--foam); color: var(--ink); box-shadow: none; }
.spl-next .spl-title { margin: 0; max-width: 16ch; font: 300 clamp(1.85rem, 3.6vw, 3rem)/1.04 var(--sans); letter-spacing: -.045em; text-wrap: balance; color: inherit; text-transform: none; }
.spl-next .spl-title em { font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: -.02em; }
.spl-next .spl-eyebrow { margin: 0; font-size: 11px; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; color: var(--mist); }
.spl-next .spl-card--go .spl-eyebrow { color: rgb(4 16 30 / .55); }
.spl-next .spl-text { margin: 0; max-width: 52ch; font-size: 15px; line-height: 1.6; color: rgb(238 243 246 / .68); }
.spl-next .spl-card--go .spl-text { color: rgb(4 16 30 / .66); }
.spl-next .spl-steps { display: grid; margin: .25rem 0 0; padding: 0; list-style: none; counter-reset: spl; border-top: 1px solid rgb(4 16 30 / .14); }
.spl-next .spl-steps li { display: grid; grid-template-columns: 2.25rem 1fr; gap: .9rem; margin: 0; padding: 1rem 0; counter-increment: spl; border-bottom: 1px solid rgb(4 16 30 / .14); }
.spl-next .spl-steps li::before { content: counter(spl, decimal-leading-zero); padding-top: .15rem; font-size: 11px; font-weight: 500; letter-spacing: .12em; color: rgb(4 16 30 / .5); font-variant-numeric: tabular-nums; }
.spl-next .spl-steps strong { display: block; font-size: 1.0625rem; font-weight: 500; letter-spacing: -.01em; color: var(--ink); }
.spl-next .spl-steps span { display: block; margin-top: .15rem; font-size: 14px; line-height: 1.5; color: rgb(4 16 30 / .62); }
.spl-next .spl-actions { display: grid; gap: .9rem; margin-top: auto; padding-top: .5rem; }
/* Pill buttons with a round arrow, as on the marketing site */
.spl-next .spl-btn, .spl-dialog .spl-btn { display: inline-flex; align-items: center; justify-content: space-between; gap: .75rem; min-height: 3.25rem; margin: 0; padding: .25rem .5rem .25rem 1.5rem; border-radius: 999px; border: 0; font: 500 15px/1.2 var(--sans, system-ui); text-decoration: none; cursor: pointer; transition: transform .15s, background-color .2s, box-shadow .2s; }
.spl-next .spl-btn:active, .spl-dialog .spl-btn:active { transform: scale(.98); }
.spl-next .spl-btn:focus-visible, .spl-dialog .spl-btn:focus-visible, .spl-dialog .spl-field:focus-visible, .spl-next a:focus-visible { outline: 2px solid #8ec5ff; outline-offset: 3px; }
.spl-next .spl-btn .spl-arrow, .spl-dialog .spl-btn .spl-arrow { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: 50%; flex: none; transition: transform .3s; }
.spl-next .spl-btn:hover .spl-arrow, .spl-dialog .spl-btn:hover .spl-arrow { transform: translateX(2px); }
.spl-next .spl-btn .spl-arrow svg, .spl-dialog .spl-btn .spl-arrow svg { width: 1rem; height: 1rem; }
.spl-next .spl-btn--go, .spl-dialog .spl-btn--go { background: var(--ink, #04101e); color: var(--foam, #eef3f6); }
.spl-next .spl-btn--go:hover, .spl-dialog .spl-btn--go:hover { background: #0a1e33; }
.spl-next .spl-btn--go .spl-arrow, .spl-dialog .spl-btn--go .spl-arrow { background: var(--foam, #eef3f6); color: var(--ink, #04101e); }
.spl-next .spl-btn--delete { background: transparent; color: #ffb3a8; box-shadow: inset 0 0 0 1px rgb(255 138 122 / .5); }
.spl-next .spl-btn--delete:hover { background: rgb(255 138 122 / .1); box-shadow: inset 0 0 0 1px rgb(255 138 122 / .85); }
.spl-next .spl-btn--delete .spl-arrow { background: rgb(255 138 122 / .16); color: #ffb3a8; }
.spl-next .spl-btn--link { background: var(--ink); color: var(--foam); }
.spl-next .spl-btn--link .spl-arrow { background: var(--foam); color: var(--ink); }
.spl-next .spl-btn[disabled], .spl-dialog .spl-btn[disabled] { opacity: .55; cursor: progress; }
.spl-next .spl-sent { margin: 0; padding: .9rem 1.1rem; border-radius: 1rem; background: rgb(127 224 176 / .12); box-shadow: inset 0 0 0 1px rgb(127 224 176 / .35); color: var(--mint); font-size: 15px; font-weight: 500; line-height: 1.45; }
.spl-next .spl-card--go .spl-sent { background: rgb(15 107 58 / .1); box-shadow: inset 0 0 0 1px rgb(15 107 58 / .3); color: #0b5a30; }
.spl-next .spl-next-box { display: grid; gap: .6rem; padding: 1.1rem 1.25rem; border-radius: 1.25rem; background: rgb(4 16 30 / .06); }
.spl-next .spl-next-box strong { font-size: 1.0625rem; font-weight: 500; color: var(--ink); }
.spl-next .spl-foot { margin: 0; font-size: 13px; color: rgb(238 243 246 / .55); }
.spl-next .spl-foot a { color: var(--foam); text-decoration: underline; text-underline-offset: .2em; text-decoration-color: rgb(238 243 246 / .4); }

.spl-dialog { --ink: #04101e; --deep: #0a1e33; --mist: #b8c9d8; --foam: #eef3f6;
  width: min(36rem, calc(100vw - 2rem)); max-height: min(92dvh, 52rem); margin: auto; padding: 0; border: 0; border-radius: 1.75rem; background: var(--deep); color: var(--foam); overflow-y: auto; overscroll-behavior: contain;
  font: 400 1rem/1.5 var(--spl-sans-a, system-ui), var(--spl-sans-b, system-ui), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; box-shadow: inset 0 0 0 1px rgb(238 243 246 / .1), 0 40px 100px rgb(0 0 0 / .5); }
.spl-dialog::backdrop { background: rgb(4 16 30 / .72); backdrop-filter: blur(6px); }
.spl-dialog .spl-form { display: grid; gap: 1rem; margin: 0; padding: clamp(1.5rem, 4vw, 2.25rem); }
.spl-dialog .spl-dtitle { margin: 0; font: 300 clamp(1.5rem, 3vw, 2rem)/1.15 var(--spl-sans-a, system-ui), var(--spl-sans-b, system-ui), ui-sans-serif, system-ui, sans-serif; letter-spacing: -.035em; color: var(--foam); text-transform: none; }
.spl-dialog .spl-dtext { margin: 0; color: rgb(238 243 246 / .62); font-size: 15px; line-height: 1.5; }
.spl-dialog .spl-box { display: grid; gap: .25rem; margin: 0; padding: .75rem 1rem .65rem; border-radius: 1rem; background: rgb(238 243 246 / .06); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .12); transition: background-color .2s, box-shadow .2s; }
.spl-dialog .spl-box:focus-within { background: rgb(238 243 246 / .09); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .4); }
.spl-dialog .spl-box:has([aria-invalid="true"]) { box-shadow: inset 0 0 0 1px rgb(255 138 122 / .7); }
.spl-dialog .spl-fieldlabel { font-size: 10px; font-weight: 500; letter-spacing: .16em; text-transform: uppercase; color: rgb(184 201 216 / .85); }
.spl-dialog .spl-field { display: block; width: 100%; margin: 0; padding: 0; border: 0; border-radius: 0; background: transparent; color: var(--foam); font: inherit; font-size: 17px; outline: none; box-shadow: none; resize: none; }
.spl-dialog .spl-field:focus-visible { outline: none; }
.spl-dialog .spl-field::placeholder { color: rgb(238 243 246 / .32); }
.spl-dialog textarea.spl-field { min-height: 6.5rem; resize: vertical; }
.spl-dialog .spl-fieldhint { margin: 0; justify-self: end; font-size: 11px; letter-spacing: .12em; color: rgb(238 243 246 / .45); font-variant-numeric: tabular-nums; }
.spl-dialog .spl-fieldhint[role="alert"] { justify-self: start; letter-spacing: 0; font-size: 13px; color: #ffb3a8; }
.spl-dialog .spl-error { margin: 0; padding: .7rem .9rem; border-radius: 1rem; background: rgb(255 138 122 / .12); box-shadow: inset 0 0 0 1px rgb(255 138 122 / .45); color: #ffb3a8; font-size: 14px; font-weight: 500; }
.spl-dialog .spl-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: .6rem; margin-top: .25rem; }
.spl-dialog .spl-btn { padding: .25rem 1.4rem; justify-content: center; }
.spl-dialog .spl-btn--ghost { background: transparent; color: var(--foam); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .25); }
.spl-dialog .spl-btn--ghost:hover { box-shadow: inset 0 0 0 1px rgb(238 243 246 / .6); }
.spl-dialog .spl-btn--go { background: var(--foam); color: var(--ink); }
.spl-dialog .spl-btn--go:hover { background: #fff; }
.spl-dialog .spl-btn--delete { background: #ff8a7a; color: #2a0a06; }
.spl-dialog .spl-btn--delete:hover { background: #ffa093; }
@media (prefers-reduced-motion: no-preference) { .spl-dialog[open] { animation: spl-in .2s ease-out; } @keyframes spl-in { from { opacity: 0; transform: translateY(10px); } } }
@media print { .spl-next { display: none; } }
`;
