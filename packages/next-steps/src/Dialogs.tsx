"use client";

import { useEffect, useId, useRef, useState, useTransition, type FormEvent } from "react";
import { copy } from "./copy";

function Arrow() {
  return (
    <span className="spl-arrow" aria-hidden="true">
      <svg fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 16 16">
        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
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
function useSubmit(submit: SubmitAction, kind: "delete" | "reserve", onDone: (duplicate: boolean) => void) {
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
  const d = copy.delete.dialog;
  const dialog = useDialog();
  const [sent, setSent] = useState(alreadySent);
  const [reason, setReason] = useState("");
  const id = useId();
  const { run, error, pending, clearError } = useSubmit(submit, "delete", () => {
    setSent(true);
    dialog.close();
  });

  useEffect(() => setSent(alreadySent), [alreadySent]);

  if (sent) return <p className="spl-sent" role="status">{copy.delete.sent}</p>;
  return (
    <>
      <p className="spl-text">{copy.delete.hint}</p>
      <button type="button" className="spl-btn spl-btn--delete" onClick={dialog.open}>{copy.delete.button}<Arrow /></button>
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

export function ReserveAction({
  submit, alreadySent, formUrl,
}: { submit: SubmitAction; alreadySent: boolean; formUrl: string }) {
  const d = copy.reserve.dialog;
  const dialog = useDialog();
  const [sent, setSent] = useState(alreadySent);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState(false);
  const id = useId();
  const { run, error, pending, clearError } = useSubmit(submit, "reserve", () => {
    setSent(true);
    dialog.close();
  });

  useEffect(() => setSent(alreadySent), [alreadySent]);

  if (sent) {
    return (
      <>
        <p className="spl-sent" role="status">{copy.reserve.sent}</p>
        <div className="spl-next-box">
          <strong>{copy.reserve.next.title}</strong>
          <p className="spl-text">{copy.reserve.next.text}</p>
          <a className="spl-btn spl-btn--link" href={formUrl} target="_blank" rel="noreferrer">{copy.reserve.next.link}<Arrow /></a>
        </div>
      </>
    );
  }
  return (
    <>
      <button type="button" className="spl-btn spl-btn--go" onClick={dialog.open}>{copy.reserve.button}<Arrow /></button>
      <dialog ref={dialog.ref} className="spl-dialog" aria-labelledby={`${id}-t`} onClick={dialog.onBackdrop} onClose={() => { clearError(); setNameError(false); }}>
        <form
          className="spl-form"
          noValidate
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            if (!name.trim()) {
              setNameError(true);
              return;
            }
            setNameError(false);
            run({ name: name.trim(), phone: phone.trim(), message: message.trim() });
          }}
        >
          <h2 className="spl-dtitle" id={`${id}-t`}>{d.title}</h2>
          <p className="spl-dtext">{d.intro}</p>
          <div className="spl-fieldwrap">
            <label className="spl-box" htmlFor={`${id}-n`}>
            <span className="spl-fieldlabel">{d.nameLabel}</span>
            <input
              id={`${id}-n`}
              className="spl-field"
              value={name}
              maxLength={120}
              autoComplete="name"
              aria-invalid={nameError}
              aria-describedby={nameError ? `${id}-ne` : undefined}
              onChange={(e) => setName(e.target.value)}
            />
            </label>
            {nameError && <p className="spl-fieldhint" id={`${id}-ne`} role="alert">{copy.common.errors.name}</p>}
          </div>
          <label className="spl-box" htmlFor={`${id}-p`}>
            <span className="spl-fieldlabel">{d.phoneLabel}</span>
            <input id={`${id}-p`} className="spl-field" type="tel" value={phone} maxLength={40} autoComplete="tel" onChange={(e) => setPhone(e.target.value)} />
          </label>
          <label className="spl-box" htmlFor={`${id}-m`}>
            <span className="spl-fieldlabel">{d.messageLabel}</span>
            <textarea id={`${id}-m`} className="spl-field" value={message} maxLength={MAX_MESSAGE} placeholder={d.messagePlaceholder} onChange={(e) => setMessage(e.target.value)} />
            <span className="spl-fieldhint">{copy.common.charsLeft(MAX_MESSAGE - message.length)}</span>
          </label>
          {error && <p className="spl-error" role="alert">{error}</p>}
          <div className="spl-actions">
            <button type="button" className="spl-btn spl-btn--ghost" onClick={dialog.close}>{d.cancel}</button>
            <button type="submit" className="spl-btn spl-btn--go" disabled={pending} aria-busy={pending}>{pending ? d.pending : d.submit}</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
