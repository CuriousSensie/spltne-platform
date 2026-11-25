"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ROUTES, type Audience } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  form: Content["form"];
  contact: Content["contact"];
  serviceNames: readonly string[];
  initialService?: number;
  initialWhere?: Audience;
}

type Errors = Partial<Record<"where" | "services" | "name" | "email" | "phone" | "message" | "consent", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s/().-]{5,}$/;

/**
 * Two-step quote request. A preview collects no data, so "send" composes a mailto: message
 * from the answers. Without JS the same fields post to mailto: as plain text.
 */
export function QuoteForm({ form, contact, serviceNames, initialService, initialWhere }: Props) {
  const [step, setStep] = useState<1 | 2>(1);
  const [where, setWhere] = useState<Audience | "">(initialWhere ?? "");
  const [services, setServices] = useState<number[]>(initialService !== undefined ? [initialService] : []);
  const [size, setSize] = useState("");
  const [freq, setFreq] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [callTime, setCallTime] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLFormElement>(null);

  const l = form.mailLabels;
  const whereLabel = where === "dom" ? form.whereHome : where === "podjetja" ? form.whereBusiness : "";

  const body = useMemo(() => {
    const lines = [
      `${l.where}: ${whereLabel}`,
      `${l.services}: ${services.map((i) => serviceNames[i]).filter(Boolean).join(", ")}`,
      size ? `${l.size}: ${size} ${form.sizeUnit}` : "",
      freq ? `${l.frequency}: ${freq}` : "",
      "",
      `${l.name}: ${name}`,
      `${l.email}: ${email}`,
      phone ? `${l.phone}: ${phone}` : "",
      callTime ? `${l.callTime}: ${callTime}` : "",
      "",
      `${l.message}:`,
      message,
    ];
    return lines.filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
  }, [l, whereLabel, services, serviceNames, size, freq, name, email, phone, callTime, message, form.sizeUnit]);

  const focusFirst = (errs: Errors) => {
    const order: (keyof Errors)[] = ["where", "services", "name", "email", "phone", "message", "consent"];
    const first = order.find((k) => errs[k]);
    if (!first) return;
    requestAnimationFrame(() => {
      const el = rootRef.current?.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] textarea`);
      el?.focus();
    });
  };

  const validateStep1 = (): Errors => {
    const e: Errors = {};
    if (!where) e.where = form.errWhere;
    if (services.length === 0) e.services = form.errService;
    return e;
  };
  const validateStep2 = (): Errors => {
    const e: Errors = {};
    if (!name.trim()) e.name = form.errName;
    if (!email.trim()) e.email = form.errEmail;
    else if (!EMAIL_RE.test(email.trim())) e.email = form.errEmailInvalid;
    if (phone.trim() && !PHONE_RE.test(phone.trim())) e.phone = form.errPhone;
    if (!message.trim()) e.message = form.errMessage;
    if (!consent) e.consent = form.errConsent;
    return e;
  };

  const next = () => {
    const e = validateStep1();
    setErrors(e);
    if (Object.keys(e).length) return focusFirst(e);
    setStep(2);
    requestAnimationFrame(() => rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = { ...validateStep1(), ...validateStep2() };
    setErrors(e);
    if (Object.keys(e).length) {
      if (e.where || e.services) setStep(1);
      return focusFirst(e);
    }
    if (trap) {
      // honeypot filled: behave as if sent, send nothing
      setDone(body);
      return;
    }
    setDone(body);
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(form.mailSubject)}&body=${encodeURIComponent(body)}`;
  };

  const toggleService = (i: number) =>
    setServices((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  const copy = async () => {
    if (!done) return;
    try {
      await navigator.clipboard.writeText(done);
      setCopied(true);
    } catch (err) {
      // Clipboard blocked: leave the text visible so it can be selected by hand.
      console.warn("[form] clipboard unavailable", err);
    }
  };

  const errList = Object.values(errors).filter(Boolean) as string[];

  if (done !== null) {
    return (
      <div className="qf" id="povprasevanje">
        <div className="qf__done" role="status">
          <h3>{form.successTitle}</h3>
          <p className="muted">{form.successBody}</p>
          <p className="qf__promise">{form.successPromise}</p>
          <div className="qf__copy">
            <p className="small muted">{form.successFallback}</p>
            <pre>{done}</pre>
            <button type="button" className="btn btn--ghost btn--sm" onClick={copy} style={{ width: "fit-content" }}>
              {copied ? form.copied : form.copy}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const field = (key: keyof Errors) => ({
    "data-field": key,
    "data-invalid": errors[key] ? "true" : undefined,
  });

  return (
    <form
      ref={rootRef}
      id="povprasevanje"
      className="qf"
      noValidate
      onSubmit={submit}
      action={`mailto:${contact.email}`}
      method="post"
      encType="text/plain"
    >
      <h2 className="qf__title">{form.title}</h2>
      <div className="qf__progress" role="group" aria-label={form.stepsAria} data-js-only>
        <span>
          {form.stepLabel} {step} {form.stepOf} 2
        </span>
        <i style={{ "--p": step === 1 ? 0.5 : 1 } as React.CSSProperties} aria-hidden="true" />
      </div>

      {errList.length > 0 && (
        <div className="qf__summary" role="alert">
          <strong>{form.errSummary}</strong>
          <ul>
            {errList.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      <fieldset hidden={step !== 1}>
        <fieldset {...field("where")}>
          <legend>{form.where}</legend>
          <div className="seg" role="radiogroup" aria-label={form.where}>
            {(
              [
                ["dom", form.whereHome],
                ["podjetja", form.whereBusiness],
              ] as const
            ).map(([val, label]) => (
              <label className="choice" key={val}>
                <input type="radio" name="kje" value={label} checked={where === val} onChange={() => setWhere(val)} aria-describedby={errors.where ? "err-where" : undefined} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          {errors.where && (
            <p className="field__err" id="err-where">
              {errors.where}
            </p>
          )}
        </fieldset>

        <fieldset {...field("services")}>
          <legend>
            {form.which}
            <span className="hint">{form.whichHint}</span>
          </legend>
          <div className="chips">
            {serviceNames.map((n, i) => (
              <label className="choice choice--check" key={n}>
                <input type="checkbox" name="storitev" value={n} checked={services.includes(i)} onChange={() => toggleService(i)} aria-describedby={errors.services ? "err-services" : undefined} />
                <span>{n}</span>
              </label>
            ))}
          </div>
          {errors.services && (
            <p className="field__err" id="err-services">
              {errors.services}
            </p>
          )}
        </fieldset>

        <div className="field">
          <label htmlFor="qf-size">
            {form.size} <small>({form.optional})</small>
          </label>
          <div className="size-input">
            <input id="qf-size" name="velikost" type="number" inputMode="numeric" min={1} max={100000} value={size} onChange={(e) => setSize(e.target.value)} />
            <span>{form.sizeUnit}</span>
          </div>
          <p className="small muted">{form.sizeHint}</p>
        </div>

        <fieldset>
          <legend>{form.how}</legend>
          <div className="chips chips--freq" role="radiogroup" aria-label={form.how}>
            {form.frequencies.map((f) => (
              <label className="choice" key={f}>
                <input type="radio" name="pogostost" value={f} checked={freq === f} onChange={() => setFreq(f)} />
                <span>{f}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </fieldset>

      <fieldset hidden={step !== 2}>
        <div className="field__row">
          <div className="field" {...field("name")}>
            <label htmlFor="qf-name">{form.name} *</label>
            <input id="qf-name" name="ime" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
            {errors.name && (
              <p className="field__err" id="err-name">
                {errors.name}
              </p>
            )}
          </div>
          <div className="field" {...field("email")}>
            <label htmlFor="qf-email">{form.email} *</label>
            <input id="qf-email" name="eposta" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-required="true" aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} />
            {errors.email && (
              <p className="field__err" id="err-email">
                {errors.email}
              </p>
            )}
          </div>
        </div>
        <div className="field__row">
          <div className="field" {...field("phone")}>
            <label htmlFor="qf-phone">
              {form.phone} <small>({form.optional})</small>
            </label>
            <input id="qf-phone" name="telefon" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-phone" : undefined} />
            {errors.phone && (
              <p className="field__err" id="err-phone">
                {errors.phone}
              </p>
            )}
          </div>
          <div className="field">
            <label htmlFor="qf-call">
              {form.callTime} <small>({form.optional})</small>
            </label>
            <input id="qf-call" name="cas-klica" type="text" value={callTime} onChange={(e) => setCallTime(e.target.value)} aria-describedby="hint-call" />
            <p className="small muted" id="hint-call">
              {form.callTimeHint}
            </p>
          </div>
        </div>
        <div className="field" {...field("message")}>
          <label htmlFor="qf-msg">{form.message} *</label>
          <textarea id="qf-msg" name="sporocilo" placeholder={form.messagePlaceholder} value={message} onChange={(e) => setMessage(e.target.value)} aria-required="true" aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-msg" : undefined} />
          {errors.message && (
            <p className="field__err" id="err-msg">
              {errors.message}
            </p>
          )}
        </div>
        <div className="hp" aria-hidden="true">
          <input type="text" name="web" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </div>
        <div {...field("consent")}>
          <label className="consent">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-describedby={errors.consent ? "err-consent" : undefined} />
            <span>
              {form.consent}
              <Link href={ROUTES.privacy}>{form.consentLink}</Link>
              {form.consentAfter}
            </span>
          </label>
          {errors.consent && (
            <p className="field__err" id="err-consent">
              {errors.consent}
            </p>
          )}
        </div>
        <p className="small muted">{form.requiredNote}</p>
      </fieldset>

      <div className="qf__nav">
        {step === 2 && (
          <button type="button" className="btn btn--ghost" onClick={() => setStep(1)} data-js-only>
            {form.back}
          </button>
        )}
        {step === 1 ? (
          <button type="button" className="btn" onClick={next} data-js-only>
            {form.next} <span className="arrow" aria-hidden="true">→</span>
          </button>
        ) : null}
        <button type="submit" className="btn" hidden={step === 1}>
          {form.send}
        </button>
      </div>
    </form>
  );
}
