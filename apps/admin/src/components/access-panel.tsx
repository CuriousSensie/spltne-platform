"use client";

import { useActionState, useState, useTransition } from "react";
import { generateAccess, revealPassword, type AccessState } from "@/actions";
import { CopyButton } from "./copy-button";
import { SubmitButton } from "./submit-button";

const INITIAL: AccessState = { ok: true };

interface Props {
  slug: string;
  host: string;
  email: string;
  /** A stored copy of the current password exists, so it can be shown on request. */
  viewable: boolean;
  /** Preformatted "when was it set", or null when unknown (set before this was recorded). */
  setAt: string | null;
}

/** Client access: link, client email and the current password (hidden until asked), plus change/generate. */
export function AccessPanel({ slug, host, email, viewable, setAt }: Props) {
  const [state, action] = useActionState(generateAccess.bind(null, slug), INITIAL);
  const [openedOn, setOpenedOn] = useState<AccessState | null>(null);
  const [typed, setTyped] = useState("");
  const [shown, setShown] = useState<string | null>(null);
  const [lastSeen, setLastSeen] = useState<AccessState>(state);
  const [note, setNote] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  // A freshly saved password is shown right away (derived during render, no effect needed).
  if (state !== lastSeen) {
    setLastSeen(state);
    if (state.ok && state.password) { setShown(state.password); setNote(null); }
  }

  const link = `https://${host}`;
  const open = openedOn !== null && (openedOn === state || !state.ok);
  const canShow = viewable || Boolean(shown);
  const close = () => { setOpenedOn(null); setTyped(""); };

  const reveal = () => {
    setNote(null);
    startTransition(async () => {
      const r = await revealPassword(slug);
      if (r.ok && r.password) setShown(r.password);
      else setNote(r.message ?? "Could not load the password.");
    });
  };

  return (
    <div className="access">
      <dl className="access-rows">
        <div className="line">
          <dt>Preview link</dt>
          <dd><a href={link} target="_blank" rel="noreferrer">{host}</a></dd>
          <CopyButton value={link} label="Copy link" />
        </div>
        <div className="line">
          <dt>Client email</dt>
          <dd>{email}</dd>
          <CopyButton value={email} label="Copy client email" />
        </div>
        <div className="line">
          <dt>Password</dt>
          <dd>
            {shown ? (
              <span className="secret" data-testid="current-password">{shown}</span>
            ) : canShow ? (
              <span className="secret masked" aria-label="Password hidden">••••••</span>
            ) : (
              <span className="mut">Not viewable</span>
            )}
            <small className="mut">{setAt ? `Set ${setAt}` : "Set date unknown"}</small>
          </dd>
          <span className="line-actions">
            {shown ? (
              <>
                <button type="button" className="secondary sm" onClick={() => setShown(null)}>Hide</button>
                <CopyButton value={shown} label="Copy password" />
              </>
            ) : canShow ? (
              <button type="button" className="secondary sm" onClick={reveal} disabled={pending} aria-busy={pending}>
                {pending ? "Loading…" : "Show"}
              </button>
            ) : null}
          </span>
        </div>
      </dl>

      {note && <p className="msg err" role="alert" style={{ marginTop: ".75rem" }}>{note}</p>}
      {!canShow && !note && (
        <p className="hint" style={{ marginTop: ".75rem" }}>
          This password was set before it could be viewed here. Set a new one and it will show on this page from then on.
        </p>
      )}

      <div className="access-actions">
        {shown && (
          <CopyButton value={`Povezava: ${link}\nGeslo: ${shown}`} label="Copy link and password" text="Copy link and password" />
        )}
        {!open && (
          <button type="button" className={canShow ? "secondary sm" : undefined} onClick={() => setOpenedOn(state)}>
            {canShow ? "Change password" : "Set password"}
          </button>
        )}
      </div>

      {open && (
        <form action={action} className="confirm-box" onKeyDown={(e) => e.key === "Escape" && close()}>
          <div className="field">
            <label htmlFor="access-password">Password <span className="hint">(optional)</span></label>
            <input
              id="access-password"
              name="password"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Leave empty to generate one"
              maxLength={6}
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              className="pw-input"
              aria-describedby="access-password-hint"
            />
            <p id="access-password-hint" className="hint">
              6 letters or digits, like 29GT12. Leave empty to generate one. This is also the code your client types on spletne.com, which opens the preview and signs them in.
            </p>
          </div>
          <p role="alert">The current password stops working immediately. Nothing is emailed; you pass the new one on yourself.</p>
          <div className="row">
            <SubmitButton pendingLabel="Saving…">{typed.trim() ? "Use this password" : "Generate password"}</SubmitButton>
            <button type="button" className="secondary" onClick={close}>Cancel</button>
          </div>
        </form>
      )}

      {!state.ok && state.message && <p className="msg err" role="alert" style={{ marginTop: "1rem" }}>{state.message}</p>}
    </div>
  );
}
