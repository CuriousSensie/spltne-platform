"use client";

import { useActionState } from "react";
import { login, type FormState } from "@/actions";

const INITIAL: FormState = { ok: true };

export function LoginForm() {
  const [state, action, pending] = useActionState(login, INITIAL);
  return (
    <form action={action}>
      <label className="f">Email
        <input name="email" type="email" autoComplete="username" required autoFocus defaultValue={state.email} />
      </label>
      <label className="f">Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {!state.ok && <p className="msg err" role="alert" style={{ marginBottom: "1rem" }}>{state.message}</p>}
      <button disabled={pending} aria-busy={pending} style={{ width: "100%" }}>{pending ? "Logging in…" : "Log in"}</button>
    </form>
  );
}
