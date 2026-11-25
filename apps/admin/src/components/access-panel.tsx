"use client";

import { useActionState, useState } from "react";
import { generateAccess, type AccessState } from "@/actions";
import { CopyButton } from "./copy-button";
import { SubmitButton } from "./submit-button";

const INITIAL: AccessState = { ok: true };

export function AccessPanel({ slug }: { slug: string }) {
  const [state, action] = useActionState(generateAccess.bind(null, slug), INITIAL);
  const [armed, setArmed] = useState(false);
  const link = state.host ? `https://${state.host}` : "";

  return (
    <div>
      {armed ? (
        <form action={action} className="confirm-box" onSubmit={() => setArmed(false)} onKeyDown={(e) => e.key === "Escape" && setArmed(false)}>
          <p role="alert">The current password stops working immediately. Nothing is emailed; you pass the new one on yourself.</p>
          <div className="row">
            <SubmitButton pendingLabel="Generating…">Generate new password</SubmitButton>
            <button type="button" className="secondary" onClick={() => setArmed(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <button type="button" className={state.password ? "secondary" : undefined} onClick={() => setArmed(true)}>
          {state.password ? "Rotate again" : "Generate password"}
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
