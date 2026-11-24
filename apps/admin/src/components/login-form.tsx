"use client";

import { useActionState } from "react";
import { login, type FormState } from "@/actions";

const INITIAL: FormState = { ok: true };

export function LoginForm() {
  const [state, action, pending] = useActionState(login, INITIAL);
  return (
    <form action={action}>
      <label className="f">E-naslov
        <input name="email" type="email" autoComplete="username" required autoFocus defaultValue={state.email} />
      </label>
      <label className="f">Geslo
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {!state.ok && <p className="msg err" role="alert">{state.message}</p>}
      <button disabled={pending}>{pending ? "…" : "Prijava"}</button>
    </form>
  );
}
