"use client";

import { useActionState } from "react";
import { sendAccess, type AccessState } from "@/actions";

export function AccessPanel({ slug }: { slug: string }) {
  const [state, action, pending] = useActionState(sendAccess.bind(null, slug), { ok: true } as AccessState);
  return (
    <form action={action}>
      <button disabled={pending}>{pending ? "…" : "Send access to client"}</button>
      {state.message && <p className={`msg ${state.ok ? "" : "err"}`} role="status">{state.message}</p>}
      {state.password && (
        <div className="msg" role="status">
          {state.emailed ? "Email sent. " : ""}Save these details now; they cannot be shown again.{"\n"}
          Link: https://{state.host}{"\n"}
          Password: <span className="secret">{state.password}</span>{"\n"}
          Code: <span className="secret">{state.code}</span>
        </div>
      )}
    </form>
  );
}
