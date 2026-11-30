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
  padding: clamp(4rem, 9vw, 8rem) 1.25rem clamp(2.5rem, 5vw, 4rem); min-height: min(100svh, 56rem); display: grid; align-content: center; border-top: 1px solid rgb(238 243 246 / .12);
  font: 400 1rem/1.5 var(--sans); letter-spacing: 0; text-align: left; text-transform: none; -webkit-font-smoothing: antialiased;
}
/* Fallback (no WebGL2 / reduced data): a static ocean-toned gradient. The shader canvas paints over it. */
.spl-next::before { content: ""; position: absolute; inset: 0; z-index: -3; pointer-events: none;
  background: radial-gradient(55% 70% at 85% 20%, rgb(79 127 159 / .35), transparent 70%), radial-gradient(60% 80% at 0% 100%, rgb(15 47 74 / .9), transparent 70%), #07172a; }
.spl-next .spl-canvas { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; display: block; }
/* Same fade as the homepage CTA: from ink at the top, thinning in the middle, back to ink at the bottom. */
.spl-next::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: linear-gradient(to bottom, #04101e, rgb(4 16 30 / .4), rgb(4 16 30 / .9)); }
.spl-next .spl-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.spl-next .spl-wrap { max-width: 96rem; margin: 0 auto; display: grid; gap: clamp(2.5rem, 5vw, 4rem); padding-inline: clamp(0rem, 3vw, 3rem); }
.spl-next .spl-main { display: grid; gap: 3rem; }
@media (min-width: 1024px) { .spl-next .spl-main { grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 3rem; align-items: end; }
  .spl-next .spl-left { grid-column: span 6; } .spl-next .spl-right { grid-column: 7 / span 6; padding-bottom: .5rem; } }
.spl-next .spl-left { display: grid; align-content: end; justify-items: start; gap: 1.5rem; }
.spl-next .spl-right { display: grid; gap: 2rem; }
.spl-next .spl-label { display: inline-flex; align-items: center; gap: .6rem; margin: 0; font-size: 11px; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; color: var(--mist); }
.spl-next .spl-label svg { width: 1rem; height: 1rem; flex: none; }
.spl-next .spl-label--quiet { color: rgb(184 201 216 / .7); }
.spl-next .spl-h2 { margin: 0; max-width: 14ch; font: 300 clamp(2.4rem, 5.6vw, 5rem)/1.0 var(--sans); letter-spacing: -.045em; text-wrap: balance; color: var(--foam); text-transform: none; }
.spl-next .spl-h2 em { display: inline-block; font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: -.02em; }
.spl-next .spl-badge { display: inline-flex; align-items: center; gap: .6rem; margin: 0; padding: .35rem 1rem .35rem .8rem; border-radius: 999px; box-shadow: inset 0 0 0 1px rgb(238 243 246 / .2); background: rgb(238 243 246 / .05); color: var(--foam); font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; }
.spl-next .spl-dot { width: .5rem; height: .5rem; border-radius: 50%; background: var(--mint); box-shadow: 0 0 0 4px rgb(127 224 176 / .18); }
.spl-next .spl-badge[data-warn="true"] { box-shadow: inset 0 0 0 1px rgb(255 138 122 / .55); color: #ffb3a8; }
.spl-next .spl-badge[data-warn="true"] .spl-dot { background: var(--coral); box-shadow: 0 0 0 4px rgb(255 138 122 / .2); }
.spl-next .spl-lead { margin: 0; max-width: 33.75rem; font-size: 16px; line-height: 1.5; color: rgb(238 243 246 / .7); }
@media (min-width: 640px) { .spl-next .spl-lead { font-size: 17px; } }
.spl-next .spl-steps { display: grid; margin: .9rem 0 0; padding: 0; list-style: none; counter-reset: spl; border-top: 1px solid rgb(238 243 246 / .12); }
.spl-next .spl-steps li { display: grid; grid-template-columns: 2.5rem 1fr; gap: .75rem; margin: 0; padding: 1.15rem 0; counter-increment: spl; border-bottom: 1px solid rgb(238 243 246 / .12); }
.spl-next .spl-steps li::before { content: counter(spl, decimal-leading-zero); padding-top: .35rem; font-size: 11px; font-weight: 500; letter-spacing: .12em; color: rgb(238 243 246 / .4); font-variant-numeric: tabular-nums; }
.spl-next .spl-steps strong { display: block; font-size: clamp(1.1rem, 1.6vw, 1.35rem); font-weight: 300; line-height: 1.2; letter-spacing: -.025em; color: var(--foam); }
.spl-next .spl-steps span { display: block; max-width: 52ch; margin-top: .35rem; font-size: 15px; line-height: 1.45; color: rgb(238 243 246 / .58); }
.spl-next .spl-included { margin: .9rem 0 0; }
.spl-next .spl-included b { display: block; font-size: 15px; font-weight: 500; color: var(--foam); }
.spl-next .spl-included span { margin-top: .2rem; }
.spl-next .spl-primary { display: grid; gap: 1rem; justify-items: start; }
/* The quiet way out: a hairline, the access note, and a coral outlined pill */
.spl-next .spl-exit { display: grid; gap: 1.25rem; padding-top: 1.75rem; border-top: 1px solid rgb(238 243 246 / .12); }
@media (min-width: 900px) { .spl-next .spl-exit { grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 3rem; } }
.spl-next .spl-exit-title { margin: 0 0 .4rem; font-size: 11px; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; color: var(--mist); }
.spl-next .spl-exit-text { margin: 0; max-width: 70ch; font-size: 14px; line-height: 1.55; color: rgb(238 243 246 / .55); }
.spl-next .spl-exit-action { display: grid; justify-items: start; }
.spl-next .spl-btn, .spl-dialog .spl-btn { display: inline-flex; align-items: center; justify-content: space-between; gap: .75rem; min-height: 3.5rem; margin: 0; padding: .25rem .5rem .25rem 1.5rem; border-radius: 999px; border: 0; font: 500 15px/1.2 var(--sans, system-ui); text-decoration: none; cursor: pointer; transition: transform .15s, background-color .2s, box-shadow .2s; }
.spl-next .spl-btn:active, .spl-dialog .spl-btn:active { transform: scale(.98); }
.spl-next .spl-btn:focus-visible, .spl-dialog .spl-btn:focus-visible, .spl-dialog .spl-field:focus-visible, .spl-next a:focus-visible { outline: 2px solid #8ec5ff; outline-offset: 3px; }
.spl-next .spl-btn .spl-arrow, .spl-dialog .spl-btn .spl-arrow { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: 50%; flex: none; transition: transform .3s; }
.spl-next .spl-btn:hover .spl-arrow, .spl-dialog .spl-btn:hover .spl-arrow { transform: translateX(2px); }
.spl-next .spl-btn .spl-arrow svg, .spl-dialog .spl-btn .spl-arrow svg { width: 1rem; height: 1rem; }
.spl-next .spl-btn--go { background: var(--foam); color: var(--ink); min-width: min(100%, 22rem); }
.spl-next .spl-btn--go:hover { background: #fff; }
.spl-next .spl-btn--go .spl-arrow { background: var(--ink); color: var(--foam); }
.spl-next .spl-btn--link { background: rgb(238 243 246 / .08); color: var(--foam); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .22); }
.spl-next .spl-btn--link:hover { background: rgb(238 243 246 / .14); }
.spl-next .spl-btn--link .spl-arrow { background: var(--foam); color: var(--ink); }
.spl-next .spl-btn--delete { min-height: 2.9rem; padding: .25rem 1.4rem; background: transparent; color: #ffb3a8; box-shadow: inset 0 0 0 1px rgb(255 138 122 / .5); }
.spl-next .spl-btn--delete:hover { background: rgb(255 138 122 / .1); box-shadow: inset 0 0 0 1px rgb(255 138 122 / .85); }
.spl-next .spl-btn[disabled], .spl-dialog .spl-btn[disabled] { opacity: .55; cursor: progress; }
.spl-next .spl-sent { margin: 0; padding: .9rem 1.1rem; border-radius: 1rem; background: rgb(127 224 176 / .1); box-shadow: inset 0 0 0 1px rgb(127 224 176 / .35); color: var(--mint); font-size: 15px; font-weight: 500; line-height: 1.45; }
.spl-next .spl-next-box { display: grid; gap: .6rem; justify-items: start; width: 100%; padding: 1.25rem; border-radius: 1.25rem; background: rgb(238 243 246 / .06); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .12); }
.spl-next .spl-next-box strong { font-size: 1.15rem; font-weight: 300; letter-spacing: -.02em; color: var(--foam); }
.spl-next .spl-next-box .spl-text { margin: 0; font-size: 15px; line-height: 1.5; color: rgb(238 243 246 / .62); }
.spl-next .spl-more { margin: 0; max-width: 44ch; font-size: 14px; line-height: 1.5; color: rgb(238 243 246 / .6); }
.spl-next .spl-more a { color: var(--foam); font-weight: 500; text-decoration: underline; text-underline-offset: .2em; text-decoration-color: rgb(238 243 246 / .4); white-space: nowrap; }
.spl-next .spl-more a:hover { text-decoration-color: var(--foam); }
.spl-next .spl-foot { margin: 0; font-size: 13px; color: rgb(238 243 246 / .5); }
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
.spl-dialog--wide { width: min(42rem, calc(100vw - 2rem)); }
.spl-dialog .spl-dstep { margin: 0 0 .35rem; font-size: 11px; font-weight: 500; letter-spacing: .16em; text-transform: uppercase; color: rgb(184 201 216 / .75); }
.spl-dialog .spl-csec { display: grid; gap: .6rem; padding-top: 1rem; border-top: 1px solid rgb(238 243 246 / .12); }
.spl-dialog .spl-ch { margin: 0; font-size: 16px; font-weight: 500; letter-spacing: -.01em; color: var(--foam); text-transform: none; }
.spl-dialog .spl-total { margin: 0; font-size: clamp(1.9rem, 5vw, 2.4rem); font-weight: 300; line-height: 1; letter-spacing: -.04em; color: var(--foam); font-variant-numeric: tabular-nums; }
.spl-dialog .spl-prices { display: grid; gap: .35rem; margin: 0; font-size: 15px; }
.spl-dialog .spl-prices div { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; }
.spl-dialog .spl-prices dt { color: rgb(238 243 246 / .7); }
.spl-dialog .spl-prices dd { margin: 0; white-space: nowrap; font-weight: 500; color: var(--foam); font-variant-numeric: tabular-nums; }
.spl-dialog .spl-small { margin: 0; font-size: 13px; line-height: 1.45; color: rgb(238 243 246 / .55); }
.spl-dialog .spl-note { padding: .5rem .75rem; border-radius: .75rem; background: rgb(238 243 246 / .05); }
.spl-dialog .spl-center { text-align: center; }
.spl-dialog .spl-check { display: flex; gap: .75rem; margin: 0; font-size: 15px; line-height: 1.5; color: rgb(238 243 246 / .85); cursor: pointer; }
.spl-dialog .spl-check input { flex: none; width: 1.25rem; height: 1.25rem; margin: .15rem 0 0; accent-color: var(--foam); cursor: pointer; }
.spl-dialog .spl-terms { display: grid; gap: .5rem; padding: 1rem 1.1rem; border-radius: 1rem; background: rgb(238 243 246 / .07); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .1); }
.spl-dialog .spl-terms .spl-ch { font-size: 15px; }
.spl-dialog .spl-terms ul { display: grid; gap: .35rem; margin: 0; padding-left: 1.1rem; font-size: 13px; line-height: 1.45; color: rgb(238 243 246 / .7); }
.spl-dialog .spl-check a, .spl-dialog .spl-small a { color: var(--foam); text-decoration: underline; text-decoration-color: rgb(238 243 246 / .4); text-underline-offset: 3px; }
.spl-dialog .spl-btn[disabled] { cursor: not-allowed; }
.spl-dialog--toast { width: min(28rem, calc(100vw - 2rem)); }
.spl-dialog .spl-dtext--done { color: var(--foam); font-size: 17px; }
.spl-dialog .spl-dhead { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; }
.spl-dialog .spl-x { display: grid; place-items: center; flex: none; width: 2.5rem; height: 2.5rem; margin: 0; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--foam); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .25); cursor: pointer; }
.spl-dialog .spl-x:hover { box-shadow: inset 0 0 0 1px rgb(238 243 246 / .6); }
.spl-dialog .spl-x svg { width: 1rem; height: 1rem; }
.spl-dialog .spl-x--sm { width: 1.75rem; height: 1.75rem; }
.spl-dialog .spl-x--sm svg { width: .8rem; height: .8rem; }
.spl-dialog .spl-x:focus-visible, .spl-dialog .spl-linkbtn:focus-visible { outline: 2px solid #8ec5ff; outline-offset: 3px; }
.spl-dialog .spl-fieldwrap { display: grid; gap: .35rem; }
.spl-dialog .spl-row { display: grid; gap: 1rem; }
@media (min-width: 560px) { .spl-dialog .spl-row { grid-template-columns: 1fr 1fr; align-items: start; } }
.spl-dialog .spl-drop { display: grid; gap: .35rem; padding: .85rem 1rem; border-radius: 1rem; border: 1px dashed rgb(238 243 246 / .25); background: rgb(238 243 246 / .03); transition: background-color .2s, border-color .2s; }
.spl-dialog .spl-drop[data-dragging="true"] { border-color: rgb(238 243 246 / .6); background: rgb(238 243 246 / .08); }
.spl-dialog .spl-drophint { margin: 0; font-size: 14px; line-height: 1.5; color: rgb(238 243 246 / .7); }
.spl-dialog .spl-linkbtn { display: inline; margin: 0; padding: 0; border: 0; background: none; color: var(--foam); font: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: .2em; cursor: pointer; }
.spl-dialog .spl-files { display: grid; gap: .35rem; margin: .35rem 0 0; padding: 0; list-style: none; }
.spl-dialog .spl-files li { display: flex; align-items: center; gap: .75rem; padding: .35rem .35rem .35rem .75rem; border-radius: .75rem; background: rgb(238 243 246 / .06); font-size: 14px; }
.spl-dialog .spl-fname { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--foam); }
.spl-dialog .spl-fsize { flex: none; font-size: 12px; color: rgb(238 243 246 / .5); font-variant-numeric: tabular-nums; }
.spl-dialog .spl-drop .spl-fieldhint[role="alert"] { justify-self: start; }
.spl-dialog .spl-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion: no-preference) { .spl-dialog[open] { animation: spl-in .2s ease-out; } @keyframes spl-in { from { opacity: 0; transform: translateY(10px); } } }
@media print { .spl-next { display: none; } }
`;
