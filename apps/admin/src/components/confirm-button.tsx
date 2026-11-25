"use client";

import { useState } from "react";
import { SubmitButton } from "./submit-button";

/** Two-step button for destructive actions: arms an inline confirmation instead of opening a modal. */
export function ConfirmButton({
  action, label, warning, confirmLabel, pendingLabel,
}: { action: () => Promise<void>; label: string; warning: string; confirmLabel: string; pendingLabel: string }) {
  const [armed, setArmed] = useState(false);
  if (!armed) return <button type="button" className="secondary" onClick={() => setArmed(true)}>{label}</button>;
  return (
    <form action={action} className="confirm-box" onKeyDown={(e) => e.key === "Escape" && setArmed(false)}>
      <p role="alert">{warning}</p>
      <div className="row">
        <SubmitButton className="danger" pendingLabel={pendingLabel}>{confirmLabel}</SubmitButton>
        <button type="button" className="secondary" onClick={() => setArmed(false)}>Cancel</button>
      </div>
    </form>
  );
}
