"use client";

import { useActionState, useState } from "react";
import { generateAccess, type AccessState } from "@/actions";
import { CopyButton } from "./copy-button";
import { SubmitButton } from "./submit-button";

const INITIAL: AccessState = { ok: true };

export function AccessPanel({ slug }: { slug: string }) {
  const [state, action] = useActionState(generateAccess.bind(null, slug), INITIAL);
  // The form stays open while the latest result is the one it was opened on, or an error to fix.
  const [openedOn, setOpenedOn] = useState<AccessState | null>(null);
  const [typed, setTyped] = useState("");
  const open = openedOn !== null && (openedOn === state || !state.ok);
  const link = state.host ? `https://${state.host}` : "";
  const close = () => { setOpenedOn(null); setTyped(""); };

  return (
    <div>
      {open ? (
        <form action={action} className="confirm-box" onKeyDown={(e) => e.key === "Escape" && close()}>
          <div className="field">
            <label htmlFor="access-password">Password <span className="hint">(optional)</span></label>
            <input
              id="access-password"
              name="password"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Leave empty to generate one"
              maxLength={12}
              autoFocus
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              className="pw-input"
              aria-describedby="access-password-hint"
            />
            <p id="access-password-hint" className="hint">
              6 characters is easiest to say on the phone, for example 29GT12. Letters and digits only, not case sensitive.
            </p>
          </div>
          <p role="alert">The current password stops working immediately. Nothing is emailed; you pass the new one on yourself.</p>
          <div className="row">
            <SubmitButton pendingLabel="Saving…">{typed.trim() ? "Use this password" : "Generate password"}</SubmitButton>
            <button type="button" className="secondary" onClick={close}>Cancel</button>
          </div>
        </form>
      ) : (
        <button type="button" className={state.password ? "secondary" : undefined} onClick={() => setOpenedOn(state)}>
          {state.password ? "Change password" : "Set password"}
        </button>
      )}

      {!state.ok && state.message && <p className="msg err" role="alert" style={{ marginTop: "1rem" }}>{state.message}</p>}

      {state.ok && state.password && (
        <div className="access-result" role="status">
          <dl>
            <div className="line">
              <dt>Client email</dt>
              <dd>{state.recordedEmail}</dd>
              <CopyButton value={state.recordedEmail ?? ""} label="Copy client email" />
            </div>
            <div className="line">
              <dt>Link</dt>
              <dd><a href={link} target="_blank" rel="noreferrer">{state.host}</a></dd>
              <CopyButton value={link} label="Copy link" />
            </div>
            <div className="line">
              <dt>Password</dt>
              <dd className="secret">{state.password}</dd>
              <CopyButton value={state.password} label="Copy password" />
            </div>
          </dl>
          <footer>
            <span>Shown once. Leaving this page hides it for good.</span>
            <CopyButton value={`Povezava: ${link}\nGeslo: ${state.password}`} label="Copy link and password" text="Copy link and password" />
          </footer>
        </div>
      )}
    </div>
  );
}
