"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Field } from "@/components/fields";
import { describedBy } from "@/lib/aria";
import type { Delivery } from "@/lib/delivery";
import { applyBody, emptyApply, mailtoHref, validateApply, type ApplyValues, type Errors } from "@/lib/form";
import { ROUTES } from "@/lib/site";
import { track } from "@/lib/track";
import type { Content } from "@/lib/types";

interface Props {
  form: Content["form"];
  apply: Content["apply"];
  contact: Content["contact"];
  delivery: Delivery;
}

/** Open-application form. The CV field is only shown when delivery is live (a mailto: cannot carry an attachment). */
export function ApplyForm({ form, apply, contact, delivery }: Props) {
  const [v, setV] = useState<ApplyValues>(emptyApply);
  const [errors, setErrors] = useState<Errors<ApplyValues>>({});
  const [enhanced, setEnhanced] = useState(false);
  const [done, setDone] = useState<null | "live" | "mailto">(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  useEffect(() => setEnhanced(true), []);

  const set = <K extends keyof ApplyValues>(k: K, value: ApplyValues[K]) => {
    setV((p) => ({ ...p, [k]: value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };
  const errorList = Object.values(errors).filter(Boolean);
  const err = (k: keyof ApplyValues) => errors[k];

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    if (!enhanced) return;
    ev.preventDefault();
    const e = validateApply(v, form);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    track("apply_submit");
    setFailed(false);
    if (delivery === "mailto") {
      window.location.href = mailtoHref(contact.email, apply.mailSubject, applyBody(v, apply, form));
      setDone("mailto");
      return;
    }
    setBusy(true);
    try {
      const data = new FormData(ev.currentTarget);
      data.set("kind", "prijava");
      const res = await fetch("/api/obrazec", { method: "POST", body: data });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setDone("live");
    } catch (error) {
      console.error("[prijava] send failed", error);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="notice" role="status">
        <h3 className="display t-h3">{done === "live" ? form.sent : form.previewTitle}</h3>
        <p className="prose" style={{ marginTop: "0.5rem" }}>
          {done === "live" ? form.successBody : <>{form.previewBody} <a href={`mailto:${contact.email}`}>{contact.email}</a>.</>}
        </p>
      </div>
    );
  }

  return (
    <form
      className="form"
      id="prijava"
      noValidate
      method="post"
      action={delivery === "live" ? "/api/obrazec" : `mailto:${contact.email}`}
      encType={delivery === "live" ? "multipart/form-data" : "text/plain"}
      onSubmit={submit}
      aria-labelledby="apply-title"
    >
      <div>
        <h2 id="apply-title" className="display t-h2">
          {apply.title}
        </h2>
        <p className="prose" style={{ marginTop: "0.75rem" }}>
          {apply.lead}
        </p>
      </div>
      <input type="hidden" name="kind" value="prijava" />
      {errorList.length ? (
        <div ref={summaryRef} tabIndex={-1} className="notice" role="alert">
          <strong>{form.errorSummary}</strong>
          <ul style={{ marginTop: "0.5rem" }}>
            {errorList.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <div className="form__row form__row--2">
        <Field id="a-name" label={form.name} error={err("name")} required requiredText={form.required}>
          <input id="a-name" name="name" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(err("name"))} aria-describedby={describedBy("a-name", false, Boolean(err("name")))} />
        </Field>
        <Field id="a-place" label={apply.place} error={err("place")} required requiredText={form.required}>
          <input id="a-place" name="place" autoComplete="address-level2" value={v.place} onChange={(e) => set("place", e.target.value)} aria-invalid={Boolean(err("place"))} aria-describedby={describedBy("a-place", false, Boolean(err("place")))} />
        </Field>
      </div>
      <div className="form__row form__row--2">
        <Field id="a-email" label={form.email} error={err("email")} required requiredText={form.required}>
          <input id="a-email" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={Boolean(err("email"))} aria-describedby={describedBy("a-email", false, Boolean(err("email")))} />
        </Field>
        <Field id="a-phone" label={form.phone} error={err("phone")} required requiredText={form.required}>
          <input id="a-phone" name="phone" type="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={Boolean(err("phone"))} aria-describedby={describedBy("a-phone", false, Boolean(err("phone")))} />
        </Field>
      </div>
      <Field id="a-message" label={apply.message} optionalText={form.optional}>
        <textarea id="a-message" name="message" value={v.message} onChange={(e) => set("message", e.target.value)} />
      </Field>
      {delivery === "live" ? (
        <Field id="a-cv" label={apply.cv} hint={apply.cvHint} optionalText={form.optional}>
          <input id="a-cv" name="cv" type="file" accept="application/pdf" aria-describedby={describedBy("a-cv", true, false)} />
        </Field>
      ) : null}
      <div className="field" data-invalid={Boolean(err("consent"))}>
        <label className="check">
          <input type="checkbox" name="consent" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={Boolean(err("consent"))} aria-describedby={err("consent") ? "a-consent-err" : undefined} />
          <span>
            {form.consent} <Link href={ROUTES.privacy}>{form.consentLink}</Link>
          </span>
        </label>
        {err("consent") ? (
          <p className="field__error" id="a-consent-err">
            {err("consent")}
          </p>
        ) : null}
      </div>
      <div className="hp" aria-hidden="true">
        <label>
          {form.honeypot}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {failed ? (
        <p className="field__error" role="alert">
          {form.errGeneric}
        </p>
      ) : null}
      <div className="form__actions">
        <button type="submit" className="btn" disabled={busy}>
          {busy ? form.sending : apply.send} <span className="btn__arrow" aria-hidden="true">→</span>
        </button>
      </div>
      {!enhanced ? <p className="small">{form.noJs}</p> : null}
    </form>
  );
}
