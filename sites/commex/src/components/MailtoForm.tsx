"use client";

import { useRef, useState, type FormEvent } from "react";
import { mailto } from "@/lib/mail";
import type { Content } from "@/lib/types";

interface Props {
  form: Content["contactForm"];
  email: string;
}

type FieldName = "name" | "message" | "contact";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Mock enquiry form: validates in Slovenian, then opens the visitor's mail program via mailto:.
 * It never fetches or posts anything.
 */
export function MailtoForm({ form, email }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const values = {
      name: get("name"),
      company: get("company"),
      phone: get("phone"),
      email: get("email"),
      service: get("service"),
      message: get("message"),
    };

    const next: Errors = {};
    if (!values.name) next.name = form.errorName;
    if (!values.message) next.message = form.errorMessage;
    if (!values.phone && !EMAIL_SHAPE.test(values.email)) next.contact = form.errorContact;
    setErrors(next);

    const first = (["name", "contact", "message"] as const).find((k) => next[k]);
    if (first) {
      const target = first === "contact" ? (values.phone ? "email" : "phone") : first;
      formRef.current?.querySelector<HTMLElement>(`[name="${target}"]`)?.focus();
      return;
    }

    const lines = [
      [form.nameLabel, values.name],
      [form.companyLabel, values.company],
      [form.phoneLabel, values.phone],
      [form.emailLabel, values.email],
      [form.serviceLabel, values.service],
      [form.messageLabel, values.message],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`);
    window.location.href = mailto(email, form.mailSubject, lines.join("\r\n"));
  }

  const required = (
    <>
      <span className="field__req" aria-hidden="true">
        *
      </span>
      <span className="visually-hidden">({form.required})</span>
    </>
  );

  return (
    <form ref={formRef} className="mform" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="f-name">
          {form.nameLabel} {required}
        </label>
        <input id="f-name" name="name" type="text" autoComplete="name" required aria-required="true" aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "e-name" : undefined} />
      </div>
      <div className="field">
        <label htmlFor="f-company">{form.companyLabel}</label>
        <input id="f-company" name="company" type="text" autoComplete="organization" />
      </div>
      <div className="mform__pair">
        <div className="field">
          <label htmlFor="f-phone">{form.phoneLabel}</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" aria-invalid={errors.contact ? true : undefined} aria-describedby={errors.contact ? "e-contact" : undefined} />
        </div>
        <div className="field">
          <label htmlFor="f-email">{form.emailLabel}</label>
          <input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={errors.contact ? true : undefined} aria-describedby={errors.contact ? "e-contact" : undefined} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-service">{form.serviceLabel}</label>
        <select id="f-service" name="service" defaultValue={form.services[0]}>
          {form.services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-message">
          {form.messageLabel} {required}
        </label>
        <textarea id="f-message" name="message" rows={5} required aria-required="true" aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? "e-message" : undefined} />
      </div>
      <div className="mform__errors" aria-live="polite">
        {errors.name ? (
          <p id="e-name" className="field__err">
            {errors.name}
          </p>
        ) : null}
        {errors.contact ? (
          <p id="e-contact" className="field__err">
            {errors.contact}
          </p>
        ) : null}
        {errors.message ? (
          <p id="e-message" className="field__err">
            {errors.message}
          </p>
        ) : null}
      </div>
      <button type="submit" className="btn btn--primary">
        <span>{form.submit}</span>
      </button>
      <p className="mform__hint">{form.hint}</p>
    </form>
  );
}
