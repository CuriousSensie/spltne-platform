"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Choice, Field } from "@/components/fields";
import { describedBy } from "@/lib/aria";
import type { Delivery } from "@/lib/delivery";
import {
  emptyOgled,
  mailtoHref,
  ogledBody,
  validateOgledStep1,
  validateOgledStep2,
  type Errors,
  type OgledValues,
} from "@/lib/form";
import { ROUTES } from "@/lib/site";
import { track } from "@/lib/track";
import type { Content } from "@/lib/types";

interface Props {
  form: Content["form"];
  contact: Content["contact"];
  delivery: Delivery;
}

type Done = null | "live" | "mailto";

/**
 * Two-step site-visit form. Without JavaScript both steps render and the form posts as text/plain to mailto:
 * (preview) or as multipart to /api/obrazec (live). With JavaScript it validates inline and goes step by step.
 */
export function OgledForm({ form, contact, delivery }: Props) {
  const [v, setV] = useState<OgledValues>(emptyOgled);
  const [errors, setErrors] = useState<Errors<OgledValues>>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [enhanced, setEnhanced] = useState(false);
  const [done, setDone] = useState<Done>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => setEnhanced(true), []);

  const set = <K extends keyof OgledValues>(k: K, value: OgledValues[K]) => {
    setV((p) => ({ ...p, [k]: value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const showStep1 = !enhanced || step === 1;
  const showStep2 = !enhanced || step === 2;
  const errorList = Object.values(errors).filter(Boolean);

  const focusSummary = () => requestAnimationFrame(() => summaryRef.current?.focus());

  const next = () => {
    const e = validateOgledStep1(v, form);
    setErrors(e);
    if (Object.keys(e).length) return focusSummary();
    setStep(2);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    if (!enhanced) return; // no-JS: native post
    ev.preventDefault();
    if (step === 1) return next();
    const e = { ...validateOgledStep1(v, form), ...validateOgledStep2(v, form) };
    setErrors(e);
    if (Object.keys(e).length) {
      if (e.spaceType || e.service || e.place) setStep(1);
      return focusSummary();
    }
    track("ogled_submit");
    setFailed(false);
    if (delivery === "mailto") {
      window.location.href = mailtoHref(contact.email, form.mailSubject, ogledBody(v, form));
      setDone("mailto");
      return;
    }
    setBusy(true);
    try {
      const data = new FormData(ev.currentTarget);
      data.set("kind", "ogled");
      const res = await fetch("/api/obrazec", { method: "POST", body: data });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setDone("live");
    } catch (error) {
      console.error("[ogled] send failed", error);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ogledBody(v, form));
      setCopied(true);
    } catch (error) {
      console.error("[ogled] clipboard unavailable", error);
    }
  };

  if (done === "live") {
    return (
      <div className="notice" role="status">
        <h3 className="display t-h3">{form.success}</h3>
        <p className="prose" style={{ marginTop: "0.5rem" }}>
          {form.successBody}
        </p>
      </div>
    );
  }
  if (done === "mailto") {
    return (
      <div className="notice" role="status">
        <h3 className="display t-h3">{form.previewTitle}</h3>
        <p className="prose" style={{ marginTop: "0.5rem" }}>
          {form.previewBody} <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
        <p style={{ marginTop: "1rem" }}>
          <button type="button" className="btn btn--ghost" onClick={copy}>
            {copied ? form.previewCopied : form.previewCopy}
          </button>
        </p>
      </div>
    );
  }

  const action = delivery === "live" ? "/api/obrazec" : `mailto:${contact.email}`;
  const err = (k: keyof OgledValues) => errors[k];

  return (
    <form
      className="form"
      noValidate
      method="post"
      action={action}
      encType={delivery === "live" ? "multipart/form-data" : "text/plain"}
      onSubmit={submit}
      aria-labelledby="ogled-title"
    >
      <div ref={topRef}>
        <h2 id="ogled-title" className="display t-h2">
          {form.title}
        </h2>
        <p className="prose" style={{ marginTop: "0.75rem" }}>
          {form.lead}
        </p>
      </div>
      <input type="hidden" name="kind" value="ogled" />

      {enhanced ? (
        <div className="form__steps" role="group" aria-label={form.stepsAria}>
          <span>
            {form.stepWord} {step} {form.stepOf} 2
          </span>
          <span className="form__bar" aria-hidden="true">
            <i style={{ transform: `scaleX(${step / 2})` }} />
          </span>
        </div>
      ) : null}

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

      <div hidden={!showStep1} className="form" style={{ display: showStep1 ? "grid" : "none" }}>
        <Choice id="spaceType" name="spaceType" legend={form.spaceType} options={form.spaceTypes} value={v.spaceType} onChange={(x) => set("spaceType", x)} error={err("spaceType")} required requiredText={form.required} />
        <Choice id="service" name="service" legend={form.service} options={form.services} value={v.service} onChange={(x) => set("service", x)} error={err("service")} required requiredText={form.required} />
        <div className="form__row form__row--2">
          <Field id="place" label={form.place} hint={form.placeHint} error={err("place")} required requiredText={form.required}>
            <input id="place" name="place" autoComplete="address-level2" value={v.place} onChange={(e) => set("place", e.target.value)} aria-invalid={Boolean(err("place"))} aria-describedby={describedBy("place", true, Boolean(err("place")))} />
          </Field>
          <Field id="area" label={form.area} hint={form.areaHint} optionalText={form.optional}>
            <input id="area" name="area" inputMode="numeric" value={v.area} onChange={(e) => set("area", e.target.value.replace(/[^\d]/g, "").slice(0, 6))} aria-describedby={describedBy("area", true, false)} />
          </Field>
        </div>
        <Choice id="frequency" name="frequency" legend={form.frequency} options={form.frequencies} value={v.frequency} onChange={(x) => set("frequency", x)} />
        {enhanced ? (
          <div className="form__actions">
            <button type="button" className="btn" onClick={next}>
              {form.next} <span className="btn__arrow" aria-hidden="true">→</span>
            </button>
          </div>
        ) : null}
      </div>

      <div hidden={!showStep2} className="form" style={{ display: showStep2 ? "grid" : "none" }}>
        <div className="form__row form__row--2">
          <Field id="name" label={form.name} error={err("name")} required requiredText={form.required}>
            <input id="name" name="name" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(err("name"))} aria-describedby={describedBy("name", false, Boolean(err("name")))} />
          </Field>
          <Field id="company" label={form.company} optionalText={form.optional}>
            <input id="company" name="company" autoComplete="organization" value={v.company} onChange={(e) => set("company", e.target.value)} />
          </Field>
        </div>
        <div className="form__row form__row--2">
          <Field id="email" label={form.email} error={err("email")} required requiredText={form.required}>
            <input id="email" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={Boolean(err("email"))} aria-describedby={describedBy("email", false, Boolean(err("email")))} />
          </Field>
          <Field id="phone" label={form.phone} error={err("phone")} required requiredText={form.required}>
            <input id="phone" name="phone" type="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={Boolean(err("phone"))} aria-describedby={describedBy("phone", false, Boolean(err("phone")))} />
          </Field>
        </div>
        <Field id="message" label={form.message} optionalText={form.optional}>
          <textarea id="message" name="message" value={v.message} onChange={(e) => set("message", e.target.value)} />
        </Field>
        <div className="field" data-invalid={Boolean(err("consent"))}>
          <label className="check">
            <input type="checkbox" name="consent" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={Boolean(err("consent"))} aria-describedby={err("consent") ? "consent-err" : undefined} />
            <span>
              {form.consent} <Link href={ROUTES.privacy}>{form.consentLink}</Link>
            </span>
          </label>
          {err("consent") ? (
            <p className="field__error" id="consent-err">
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
          {enhanced ? (
            <button type="button" className="btn btn--ghost" onClick={() => setStep(1)}>
              {form.back}
            </button>
          ) : null}
          <button type="submit" className="btn" disabled={busy}>
            {busy ? form.sending : form.send} <span className="btn__arrow" aria-hidden="true">→</span>
          </button>
        </div>
        {!enhanced ? <p className="small">{form.noJs}</p> : null}
      </div>
    </form>
  );
}
