"use client";

import { useEffect, useId, useRef, useState, useTransition, type FormEvent } from "react";
import { copy } from "./copy";

import type { SubmitInput, SubmitResult } from "./client";

export type SubmitAction = (input: SubmitInput) => Promise<SubmitResult>;

const MAX_MESSAGE = 1000;

const errorText = (r: Extract<SubmitResult, { ok: false }>): string =>
  r.reason === "limited" ? copy.common.errors.limited : copy.common.errors.generic;

/** A native modal <dialog>: focus is trapped, Escape closes it, and focus returns to the button that opened it. */
function useDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  return {
    ref,
    open: () => ref.current?.showModal(),
    close: () => ref.current?.close(),
    /** A click on the backdrop (the dialog element itself, outside its form) closes it. */
    onBackdrop: (e: React.MouseEvent<HTMLDialogElement>) => {
      if (e.target === ref.current) ref.current?.close();
    },
  };
}

/** Runs `submit`, reports success/failure, and keeps the dialog form from double-sending. */
function useSubmit(submit: SubmitAction, kind: "delete", onDone: (duplicate: boolean) => void) {
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const run = (fields: Omit<SubmitInput, "kind">) => {
    setError(null);
    start(async () => {
      try {
        const result = await submit({ kind, ...fields });
        if (result.ok) onDone(result.duplicate);
        else setError(errorText(result));
      } catch (e) {
        console.error("[next-steps] submit failed", e);
        setError(copy.common.errors.generic);
      }
    });
  };
  return { run, error, pending, clearError: () => setError(null) };
}

export function DeleteAction({ submit, alreadySent }: { submit: SubmitAction; alreadySent: boolean }) {
  const d = copy.exit.dialog;
  const dialog = useDialog();
  // `done`: the site was taken offline (just now, or an earlier request is still open). The notice stays until closed.
  const [done, setDone] = useState(alreadySent);
  const [toastOpen, setToastOpen] = useState(true);
  const [reason, setReason] = useState("");
  const id = useId();
  const { run, error, pending, clearError } = useSubmit(submit, "delete", () => {
    setDone(true);
    setToastOpen(true);
    dialog.close();
  });

  useEffect(() => { if (alreadySent) setDone(true); }, [alreadySent]);

  if (done) {
    return toastOpen ? (
      <div className="spl-toast" role="status" aria-live="polite">
        <div className="spl-toast-text">
          <p lang="sl">{copy.exit.done.sl}</p>
          <p lang="en">{copy.exit.done.en}</p>
        </div>
        <button type="button" className="spl-toast-x" onClick={() => setToastOpen(false)} aria-label={copy.common.close}>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
        </button>
      </div>
    ) : null;
  }
  return (
    <>
      <button type="button" className="spl-btn spl-btn--delete" onClick={dialog.open}>{copy.exit.button}</button>
      <dialog ref={dialog.ref} className="spl-dialog" aria-labelledby={`${id}-t`} onClick={dialog.onBackdrop} onClose={clearError}>
        <form
          className="spl-form"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            run({ message: reason.trim() });
          }}
        >
          <h2 className="spl-dtitle" id={`${id}-t`}>{d.title}</h2>
          <p className="spl-dtext">{d.intro}</p>
          <label className="spl-box" htmlFor={`${id}-r`}>
            <span className="spl-fieldlabel">{d.reasonLabel}</span>
            <textarea
              id={`${id}-r`}
              className="spl-field"
              value={reason}
              maxLength={MAX_MESSAGE}
              placeholder={d.reasonPlaceholder}
              aria-describedby={`${id}-h`}
              onChange={(e) => setReason(e.target.value)}
            />
            <span className="spl-fieldhint" id={`${id}-h`}>{copy.common.charsLeft(MAX_MESSAGE - reason.length)}</span>
          </label>
          <p className="spl-dtext">{d.reasonHint}</p>
          {error && <p className="spl-error" role="alert">{error}</p>}
          <div className="spl-actions">
            <button type="button" className="spl-btn spl-btn--ghost" onClick={dialog.close}>{d.cancel}</button>
            <button type="submit" className="spl-btn spl-btn--delete" disabled={pending} aria-busy={pending}>{pending ? d.pending : d.submit}</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
