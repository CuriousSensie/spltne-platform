"use client";

import { useActionState } from "react";
import { sendAccess, type AccessState } from "@/actions";

export function AccessPanel({ slug }: { slug: string }) {
  const [state, action, pending] = useActionState(sendAccess.bind(null, slug), { ok: true } as AccessState);
  return (
    <form action={action}>
      <button disabled={pending}>{pending ? "…" : "Pošlji dostop stranki"}</button>
      {state.message && <p className={`msg ${state.ok ? "" : "err"}`} role="status">{state.message}</p>}
      {state.password && (
        <div className="msg" role="status">
          {state.emailed ? "E-pošta poslana. " : ""}Podatke shranite zdaj, ponovno jih ni mogoče prikazati.{"\n"}
          Povezava: https://{state.host}{"\n"}
          Geslo: <span className="secret">{state.password}</span>{"\n"}
          Koda: <span className="secret">{state.code}</span>
        </div>
      )}
    </form>
  );
}
