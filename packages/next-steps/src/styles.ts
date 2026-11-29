/**
 * Self-contained styles for the block. One typeface (Inter Tight), one dark surface, one button. Everything lives under
 * `.spl-next` / `.spl-dialog` with class names of its own (no element selectors) and sets every property a site's
 * global CSS could change, so the block is the same on every preview and clearly reads as ours, not the client's.
 * The block is exactly one screen tall (100svh); on windows too short for that it grows instead of clipping.
 */
export const STYLES = `
html:has(.spl-dialog[open]) { overflow: hidden; }
.spl-next, .spl-next *, .spl-dialog, .spl-dialog * { box-sizing: border-box; }
.spl-next {
  --ink: #04101e; --deep: #0a1e33; --mist: #b8c9d8; --foam: #eef3f6; --coral: #ff8a7a;
  --sans: var(--spl-sans-a), var(--spl-sans-b), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  --line: rgb(238 243 246 / .16); --soft: rgb(238 243 246 / .66);
  display: grid; grid-template-rows: 1fr auto; height: 100svh; padding: clamp(2rem, 8svh, 6rem) clamp(1.25rem, 6vw, 6rem) clamp(1.25rem, 4svh, 2.5rem);
  background: radial-gradient(70% 90% at 100% 0%, rgb(41 84 118 / .55), transparent 70%), radial-gradient(60% 80% at 0% 100%, rgb(15 47 74 / .85), transparent 70%), var(--ink);
  color: var(--foam); font: 400 1rem/1.5 var(--sans); letter-spacing: 0; text-align: left; text-transform: none; -webkit-font-smoothing: antialiased;
}
@media (max-height: 600px) { .spl-next { height: auto; min-height: 100svh; } }
.spl-next ::selection, .spl-dialog ::selection { background: rgb(238 243 246 / .28); color: #fff; }

/* Content: vertically centred in the space above the exit line; heading on the left, the offer on the right */
.spl-next .spl-main { align-self: center; width: 100%; max-width: 80rem; margin: 0 auto; display: grid; gap: clamp(1.25rem, 3.4svh, 2.5rem); }
@media (min-width: 960px) { .spl-next .spl-main { grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); column-gap: clamp(3rem, 7vw, 7rem); align-items: center; } }
.spl-next .spl-left, .spl-next .spl-right { display: grid; gap: clamp(1.25rem, 3.4svh, 2.5rem); align-content: center; min-width: 0; }
.spl-next .spl-h2 { margin: 0; max-width: 13ch; font: 400 clamp(2.5rem, min(5.2vw, 9.5svh), 5.25rem)/1.02 var(--sans); letter-spacing: -.035em; text-wrap: balance; color: var(--foam); text-transform: none; }
.spl-next .spl-lead { margin: 0; max-width: 44ch; font-size: clamp(1.05rem, min(1.6vw, 2.8svh), 1.3rem); line-height: 1.45; color: var(--soft); }
.spl-next .spl-lead strong { font-weight: 500; color: var(--foam); }

/* The offer: two rows, a price and one sentence each */
.spl-next .spl-offer { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.spl-next .spl-offer li { display: grid; gap: .35rem 2rem; align-items: baseline; margin: 0; padding: clamp(.9rem, 2.4svh, 1.6rem) 0; border-bottom: 1px solid var(--line); }
@media (min-width: 720px) { .spl-next .spl-offer li { grid-template-columns: clamp(7.5rem, 10vw, 10rem) minmax(0, 1fr); } }
.spl-next .spl-price { font-size: clamp(2.25rem, min(3.8vw, 7.4svh), 3.5rem); font-weight: 300; line-height: 1; letter-spacing: -.03em; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--foam); }
.spl-next .spl-what { max-width: 40ch; font-size: clamp(1rem, min(1.5vw, 2.6svh), 1.2rem); line-height: 1.4; color: var(--soft); }

/* The ask: one button, and the total with what it includes */
.spl-next .spl-deal { display: grid; gap: 1.1rem; justify-items: start; }
.spl-next .spl-btn { display: inline-flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: clamp(3.4rem, 7.5svh, 4rem); margin: 0; padding: .3rem .5rem .3rem 1.75rem; border-radius: 999px; border: 0; background: var(--foam); color: var(--ink); font: 500 16px/1.2 var(--sans); text-decoration: none; cursor: pointer; transition: transform .15s, background-color .2s; }
.spl-next .spl-btn:hover { background: #fff; }
.spl-next .spl-btn:active { transform: scale(.98); }
.spl-next .spl-btn .spl-arrow { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: 50%; background: var(--ink); color: var(--foam); flex: none; transition: transform .3s cubic-bezier(.16, 1, .3, 1); }
.spl-next .spl-btn:hover .spl-arrow { transform: translateX(3px); }
.spl-next .spl-btn .spl-arrow svg { width: 1.05rem; height: 1.05rem; }
.spl-next .spl-deal-note { display: grid; gap: .2rem; max-width: 52ch; font-size: 14px; line-height: 1.5; color: rgb(238 243 246 / .55); }
.spl-next .spl-deal-note strong { font-size: 1.25rem; font-weight: 400; letter-spacing: -.02em; color: var(--foam); }
@media (max-height: 700px) and (max-width: 719px) { .spl-next .spl-deal-note span { display: none; } }

/* Phones: same screen-tall block, a little smaller so everything still fits */
@media (max-width: 719px) {
  .spl-next .spl-main { gap: clamp(.8rem, 2.4svh, 1.5rem); }
  .spl-next .spl-h2 { font-size: clamp(2.1rem, 10.5vw, 2.75rem); }
  .spl-next .spl-lead { font-size: 1rem; }
  .spl-next .spl-price { font-size: clamp(1.9rem, 9vw, 2.4rem); }
  .spl-next .spl-what { font-size: .95rem; }
  .spl-next .spl-offer li { padding: clamp(.6rem, 1.8svh, 1.1rem) 0; }
  .spl-next .spl-mail { display: none; }
}

@media (max-width: 719px) and (max-height: 700px) {
  .spl-next { padding-top: 1.25rem; }
  .spl-next .spl-main { gap: .65rem; }
  .spl-next .spl-h2 { font-size: 2rem; }
  .spl-next .spl-lead { font-size: .95rem; line-height: 1.35; }
  .spl-next .spl-offer li { padding: .5rem 0; }
  .spl-next .spl-btn { min-height: 3rem; }
  .spl-next .spl-exit { padding-top: .75rem; }
}

/* The quiet way out: one line at the bottom of the screen */
.spl-next .spl-exit { display: flex; flex-wrap: wrap; align-items: baseline; gap: .25rem 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--line); }
.spl-next .spl-exit-text { margin: 0; font-size: 14px; color: rgb(238 243 246 / .55); }
.spl-next .spl-linkbtn { margin: 0; padding: .3rem 0; border: 0; background: none; color: #ffb3a8; font: 500 14px/1.3 var(--sans); text-decoration: underline; text-decoration-color: rgb(255 138 122 / .45); text-underline-offset: .3em; cursor: pointer; transition: color .2s, text-decoration-color .2s; }
.spl-next .spl-linkbtn:hover { color: #ffd2cb; text-decoration-color: currentColor; }
.spl-next .spl-mail { margin-left: auto; font-size: 13px; color: rgb(238 243 246 / .5); text-decoration: none; }
.spl-next .spl-mail:hover { color: var(--foam); text-decoration: underline; text-underline-offset: .2em; }
.spl-next .spl-btn:focus-visible, .spl-dialog .spl-btn:focus-visible, .spl-dialog .spl-field:focus-visible, .spl-next a:focus-visible, .spl-next .spl-linkbtn:focus-visible, .spl-next .spl-toast-x:focus-visible { outline: 2px solid #8ec5ff; outline-offset: 3px; }

/* After deleting: a notice that stays until the client closes it */
.spl-next .spl-toast { position: fixed; z-index: 2147483000; left: 50%; bottom: 1.25rem; transform: translateX(-50%); width: min(40rem, calc(100vw - 2rem)); display: grid; grid-template-columns: 1fr auto; gap: 1rem; align-items: start; padding: 1.1rem 1.1rem 1.1rem 1.4rem; border-radius: 1.25rem; background: var(--deep); color: var(--foam); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .2), 0 24px 80px rgb(0 0 0 / .55); }
.spl-next .spl-toast-text { display: grid; gap: .75rem; }
.spl-next .spl-toast-text p { margin: 0; font-size: 14px; line-height: 1.5; color: rgb(238 243 246 / .88); }
.spl-next .spl-toast-text p + p { padding-top: .75rem; border-top: 1px solid rgb(238 243 246 / .12); color: rgb(238 243 246 / .62); }
.spl-next .spl-toast-x { display: grid; place-items: center; flex: none; width: 2.25rem; height: 2.25rem; margin: 0; padding: 0; border: 0; border-radius: 50%; background: rgb(238 243 246 / .1); color: var(--foam); cursor: pointer; }
.spl-next .spl-toast-x:hover { background: rgb(238 243 246 / .2); }
.spl-next .spl-toast-x svg { width: 1rem; height: 1rem; }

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
.spl-dialog .spl-btn { display: inline-flex; align-items: center; justify-content: center; gap: .75rem; min-height: 3.25rem; margin: 0; padding: .25rem 1.4rem; border: 0; border-radius: 999px; font: 500 15px/1.2 var(--spl-sans-a, system-ui), var(--spl-sans-b, system-ui), ui-sans-serif, system-ui, sans-serif; cursor: pointer; transition: transform .15s, background-color .2s; }
.spl-dialog .spl-btn:active { transform: scale(.98); }
.spl-dialog .spl-btn[disabled] { opacity: .55; cursor: progress; }
.spl-dialog .spl-btn--ghost { background: transparent; color: var(--foam); box-shadow: inset 0 0 0 1px rgb(238 243 246 / .25); }
.spl-dialog .spl-btn--ghost:hover { box-shadow: inset 0 0 0 1px rgb(238 243 246 / .6); }
.spl-dialog .spl-btn--go { background: var(--foam); color: var(--ink); }
.spl-dialog .spl-btn--go:hover { background: #fff; }
.spl-dialog .spl-btn--delete { background: #ff8a7a; color: #2a0a06; }
.spl-dialog .spl-btn--delete:hover { background: #ffa093; }
@media (prefers-reduced-motion: no-preference) { .spl-dialog[open] { animation: spl-in .2s ease-out; } @keyframes spl-in { from { opacity: 0; transform: translateY(10px); } } }
@media print { .spl-next { display: none; } }
`;
