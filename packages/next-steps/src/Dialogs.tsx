"use client";

import { useEffect, useId, useRef, useState, useTransition, type DragEvent, type FormEvent } from "react";
import { EMAIL_RE, ORDER_MAX, type SubmitPayload, type SubmitResult } from "./client";
import { copy } from "./copy";
import { ACCEPT, checkFiles, type FileProblem } from "./files";
import { shrinkImage } from "./shrink";

export type SubmitAction = (input: SubmitPayload) => Promise<SubmitResult>;

function Arrow() {
  return (
    <span className="spl-arrow" aria-hidden="true">
      <svg fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 16 16">
        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

const errorText = (r: Extract<SubmitResult, { ok: false }>): string =>
  r.reason === "limited" ? copy.common.errors.limited : copy.common.errors.generic;

const FILE_ERRORS: Record<FileProblem, string> = {
  count: copy.common.errors.filesCount,
  total: copy.common.errors.filesTotal,
  type: copy.common.errors.filesType,
};

const formatSize = (bytes: number): string =>
  bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(bytes / 1000))} kB`;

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
function useSubmit(submit: SubmitAction, onDone: () => void) {
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const run = (payload: SubmitPayload) => {
    setError(null);
    start(async () => {
      try {
        const result = await submit(payload);
        if (result.ok) onDone();
        else setError(errorText(result));
      } catch (e) {
        console.error("[next-steps] submit failed", e);
        setError(copy.common.errors.generic);
      }
    });
  };
  return { run, error, pending, clearError: () => setError(null) };
}

/**
 * Delete: a confirmation pop-up; once confirmed, access ends on the control plane at once. A second pop-up then says
 * the site is removed within 24 hours; closing it reloads the page, which now lands on the (refusing) gate.
 */
export function DeleteAction({ submit, alreadySent }: { submit: SubmitAction; alreadySent: boolean }) {
  const d = copy.delete.dialog;
  const confirm = useDialog();
  const done = useDialog();
  const id = useId();
  const { run, error, pending, clearError } = useSubmit(submit, () => {
    confirm.close();
    done.open();
  });

  if (alreadySent) return <p className="spl-sent" role="status">{copy.delete.sent}</p>;
  return (
    <>
      <button type="button" className="spl-btn spl-btn--delete" onClick={confirm.open}>{copy.delete.button}</button>
      <dialog ref={confirm.ref} className="spl-dialog" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onClick={confirm.onBackdrop} onClose={clearError}>
        <form
          className="spl-form"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            run({ kind: "delete" });
          }}
        >
          <h2 className="spl-dtitle" id={`${id}-t`}>{d.title}</h2>
          <p className="spl-dtext" id={`${id}-d`}>{d.intro}</p>
          {error && <p className="spl-error" role="alert">{error}</p>}
          <div className="spl-actions">
            <button type="button" className="spl-btn spl-btn--ghost" onClick={confirm.close}>{d.cancel}</button>
            <button type="submit" className="spl-btn spl-btn--delete" disabled={pending} aria-busy={pending}>{pending ? d.pending : d.submit}</button>
          </div>
        </form>
      </dialog>
      {/* Access has already ended: whichever way this closes (button, Escape), the page reloads onto the gate. */}
      <dialog ref={done.ref} className="spl-dialog spl-dialog--toast" role="alertdialog" aria-labelledby={`${id}-dt`} onClose={() => window.location.reload()}>
        <div className="spl-form">
          <p className="spl-dtext spl-dtext--done" id={`${id}-dt`}>{copy.delete.sent}</p>
          <div className="spl-actions">
            <button type="button" className="spl-btn spl-btn--go" autoFocus onClick={done.close}>{copy.common.close}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}

type OrderStage = "materials" | "confirm" | "done";

/**
 * "Dokončajmo oblikovanje", two steps in one dialog: (1) the client sends their wishes, logo and photos, then (2) confirms
 * the order (company, email, reference permission, terms). Each step reaches us as its own email; we then send the
 * payment link. Closing the dialog after step 1 leaves the button on step 2.
 */
export function OrderAction({
  submit, materialsSent, confirmed, formUrl, email: knownEmail, company: knownCompany,
}: { submit: SubmitAction; materialsSent: boolean; confirmed: boolean; formUrl: string; email: string; company: string }) {
  const d = copy.reserve.dialog;
  const c = copy.confirm;
  const dialog = useDialog();
  const initial: OrderStage = confirmed ? "done" : materialsSent ? "confirm" : "materials";
  const [stage, setStage] = useState<OrderStage>(initial);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(knownEmail);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [preparing, setPreparing] = useState(false);
  const [fieldError, setFieldError] = useState<"name" | "email" | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const [company, setCompany] = useState(knownCompany);
  const [orderEmail, setOrderEmail] = useState(knownEmail);
  const [reference, setReference] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [confirmError, setConfirmError] = useState<"company" | "email" | null>(null);
  const { run, error, pending, clearError } = useSubmit(submit, () => {
    setOrderEmail(email.trim());
    setStage("confirm");
    // Same dialog, new content: start step 2 at its top.
    requestAnimationFrame(() => dialog.ref.current?.scrollTo({ top: 0 }));
  });
  const confirmRun = useSubmit(submit, () => {
    dialog.close();
    setStage("done");
  });

  useEffect(() => setStage(initial), [initial]);

  const addFiles = async (incoming: File[]) => {
    if (!incoming.length) return;
    setFileError(null);
    setPreparing(true);
    try {
      const shrunk = await Promise.all(incoming.filter((f) => f.size > 0).map(shrinkImage));
      // Functional update: two quick picks while shrinking must add up, not replace each other.
      setFiles((prev) => {
        const next = [...prev, ...shrunk];
        const problem = checkFiles(next);
        if (problem) {
          setFileError(FILE_ERRORS[problem]);
          return prev;
        }
        return next;
      });
    } finally {
      setPreparing(false);
    }
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    void addFiles(Array.from(e.dataTransfer.files));
  };

  if (stage === "done") {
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
  const closeIcon = (
    <button type="button" className="spl-x" aria-label={copy.common.close} onClick={dialog.close}>
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8" /></svg>
    </button>
  );

  return (
    <>
      {stage === "confirm" && <p className="spl-sent" role="status">{copy.reserve.waiting}</p>}
      <button type="button" className="spl-btn spl-btn--go" onClick={dialog.open}>{copy.reserve.button}<Arrow /></button>
      <dialog
        ref={dialog.ref}
        className="spl-dialog spl-dialog--wide"
        aria-labelledby={`${id}-t`}
        onClick={dialog.onBackdrop}
        onClose={() => { clearError(); confirmRun.clearError(); setFieldError(null); setFileError(null); setConfirmError(null); }}
      >
        {stage === "confirm" ? (
          <form
            className="spl-form"
            noValidate
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              if (company.trim().length < 2) return setConfirmError("company");
              if (!EMAIL_RE.test(orderEmail.trim())) return setConfirmError("email");
              setConfirmError(null);
              confirmRun.run({ kind: "confirm", companyName: company.trim(), email: orderEmail.trim(), referenceAllowed: reference, termsAccepted: true });
            }}
          >
            <div className="spl-dhead">
              <div>
                <p className="spl-dstep">{c.step}</p>
                <h2 className="spl-dtitle" id={`${id}-t`}>{c.title}</h2>
              </div>
              {closeIcon}
            </div>
            <p className="spl-dtext">{c.intro}</p>

            <section className="spl-csec" aria-labelledby={`${id}-ph`}>
              <h3 className="spl-ch" id={`${id}-ph`}>{c.price.heading}</h3>
              <p className="spl-total">{c.price.total}</p>
              <dl className="spl-prices">
                {c.price.rows.map((r) => (
                  <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>
                ))}
              </dl>
              <p className="spl-small">{c.price.note}</p>
            </section>

            <section className="spl-csec" aria-labelledby={`${id}-ch`}>
              <h3 className="spl-ch" id={`${id}-ch`}>{c.client.heading}</h3>
              <div className="spl-fieldwrap">
                <label className="spl-box" htmlFor={`${id}-c`}>
                  <span className="spl-fieldlabel">{c.client.companyLabel}</span>
                  <input
                    id={`${id}-c`} className="spl-field" value={company} maxLength={ORDER_MAX.company} autoComplete="organization" placeholder={c.client.companyPlaceholder}
                    aria-invalid={confirmError === "company"} onChange={(e) => setCompany(e.target.value)}
                  />
                </label>
                {confirmError === "company" && <p className="spl-fieldhint" role="alert">{c.errors.company}</p>}
              </div>
              <div className="spl-fieldwrap">
                <label className="spl-box" htmlFor={`${id}-ce`}>
                  <span className="spl-fieldlabel">{c.client.emailLabel}</span>
                  <input
                    id={`${id}-ce`} className="spl-field" type="email" value={orderEmail} maxLength={ORDER_MAX.email} autoComplete="email" placeholder={c.client.emailPlaceholder}
                    aria-invalid={confirmError === "email"} onChange={(e) => setOrderEmail(e.target.value)}
                  />
                </label>
                {confirmError === "email" && <p className="spl-fieldhint" role="alert">{copy.common.errors.email}</p>}
              </div>
            </section>

            <section className="spl-csec" aria-labelledby={`${id}-rh`}>
              <h3 className="spl-ch" id={`${id}-rh`}>{c.reference.heading}</h3>
              <label className="spl-check">
                {/* Consent is never pre-ticked. */}
                <input type="checkbox" checked={reference} onChange={(e) => setReference(e.target.checked)} aria-describedby={`${id}-rn`} />
                <span>{c.reference.label}</span>
              </label>
              <p className="spl-small spl-note" id={`${id}-rn`}>{c.reference.note}</p>
            </section>

            {/* The offer terms: set apart on their own background, in smaller text. */}
            <section className="spl-terms" aria-labelledby={`${id}-th`}>
              <h3 className="spl-ch" id={`${id}-th`}>{c.terms.heading}</h3>
              <ul>
                {c.terms.items.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </section>

            <label className="spl-check">
              <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
              <span>
                {c.accept.before}
                <a href={c.accept.href} target="_blank" rel="noreferrer">{c.accept.link}</a>
                {c.accept.after}
              </span>
            </label>
            <p className="spl-small">
              {c.privacy.before}
              <a href={c.privacy.href} target="_blank" rel="noreferrer">{c.privacy.link}</a>
              {c.privacy.after}
            </p>

            {confirmRun.error && <p className="spl-error" role="alert">{confirmRun.error}</p>}
            <div className="spl-actions">
              <button type="submit" className="spl-btn spl-btn--go" disabled={!accepted || confirmRun.pending} aria-busy={confirmRun.pending}>
                {confirmRun.pending ? c.pending : c.submit}<Arrow />
              </button>
            </div>
            <p className="spl-small spl-center">{c.note}</p>
          </form>
        ) : (
        <form
          className="spl-form"
          noValidate
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            if (!name.trim()) return setFieldError("name");
            if (!EMAIL_RE.test(email.trim())) return setFieldError("email");
            setFieldError(null);
            const form = new FormData();
            form.set("name", name.trim());
            form.set("email", email.trim());
            form.set("phone", phone.trim());
            form.set("message", message.trim());
            for (const f of files) form.append("files", f, f.name);
            run(form);
          }}
        >
          <div className="spl-dhead">
            <div>
              <p className="spl-dstep">{d.step}</p>
              <h2 className="spl-dtitle" id={`${id}-t`}>{d.title}</h2>
            </div>
            {closeIcon}
          </div>
          <p className="spl-dtext">{d.intro}</p>

          <div className="spl-fieldwrap">
            <label className="spl-box" htmlFor={`${id}-n`}>
              <span className="spl-fieldlabel">{d.nameLabel}</span>
              <input
                id={`${id}-n`} className="spl-field" value={name} maxLength={ORDER_MAX.name} autoComplete="name"
                aria-invalid={fieldError === "name"} aria-describedby={fieldError === "name" ? `${id}-ne` : undefined}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            {fieldError === "name" && <p className="spl-fieldhint" id={`${id}-ne`} role="alert">{copy.common.errors.name}</p>}
          </div>

          <div className="spl-row">
            <div className="spl-fieldwrap">
              <label className="spl-box" htmlFor={`${id}-e`}>
                <span className="spl-fieldlabel">{d.emailLabel}</span>
                <input
                  id={`${id}-e`} className="spl-field" type="email" value={email} maxLength={ORDER_MAX.email} autoComplete="email"
                  aria-invalid={fieldError === "email"} aria-describedby={fieldError === "email" ? `${id}-ee` : undefined}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              {fieldError === "email" && <p className="spl-fieldhint" id={`${id}-ee`} role="alert">{copy.common.errors.email}</p>}
            </div>
            <label className="spl-box" htmlFor={`${id}-p`}>
              <span className="spl-fieldlabel">{d.phoneLabel}</span>
              <input id={`${id}-p`} className="spl-field" type="tel" value={phone} maxLength={ORDER_MAX.phone} autoComplete="tel" onChange={(e) => setPhone(e.target.value)} />
            </label>
          </div>

          <label className="spl-box" htmlFor={`${id}-m`}>
            <span className="spl-fieldlabel">{d.messageLabel}</span>
            <textarea id={`${id}-m`} className="spl-field" value={message} maxLength={ORDER_MAX.message} placeholder={d.messagePlaceholder} onChange={(e) => setMessage(e.target.value)} />
            <span className="spl-fieldhint">{copy.common.charsLeft(ORDER_MAX.message - message.length)}</span>
          </label>

          <div
            className="spl-drop"
            data-dragging={dragging}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            <span className="spl-fieldlabel" id={`${id}-fl`}>{d.filesLabel}</span>
            <p className="spl-drophint">
              {d.filesHint.before}
              <button type="button" className="spl-linkbtn" aria-describedby={`${id}-fl`} onClick={() => inputRef.current?.click()}>{d.filesPick}</button>
              {d.filesHint.after}
            </p>
            <input
              ref={inputRef} type="file" multiple accept={ACCEPT} className="spl-sr" tabIndex={-1} aria-hidden="true"
              onChange={(e) => { void addFiles(Array.from(e.target.files ?? [])); e.target.value = ""; }}
            />
            {preparing && <p className="spl-drophint" role="status">{d.filesPreparing}</p>}
            {files.length > 0 && (
              <ul className="spl-files">
                {files.map((f, i) => (
                  <li key={`${f.name}-${i}`}>
                    <span className="spl-fname">{f.name}</span>
                    <span className="spl-fsize">{formatSize(f.size)}</span>
                    <button type="button" className="spl-x spl-x--sm" aria-label={d.filesRemove(f.name)} onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8" /></svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {fileError && <p className="spl-fieldhint" role="alert">{fileError} {d.filesLarger}</p>}
          </div>

          {error && <p className="spl-error" role="alert">{error}</p>}
          <div className="spl-actions">
            <button type="button" className="spl-btn spl-btn--ghost" onClick={dialog.close}>{d.cancel}</button>
            <button type="submit" className="spl-btn spl-btn--go" disabled={pending || preparing} aria-busy={pending}>{pending ? d.pending : d.submit}</button>
          </div>
        </form>
        )}
      </dialog>
    </>
  );
}
