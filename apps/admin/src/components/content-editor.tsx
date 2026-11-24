"use client";

import { useState, useTransition } from "react";
import { publishContent, saveContentDraft, type FormState } from "@/actions";
import { SchemaField, type JsonSchema } from "./schema-form";

export function ContentEditor({ slug, schema, initial }: { slug: string; schema: Record<string, unknown>; initial: unknown }) {
  const [values, setValues] = useState<unknown>(initial);
  const [result, setResult] = useState<FormState | null>(null);
  const [pending, start] = useTransition();

  const run = (fn: (slug: string, v: unknown) => Promise<FormState>) =>
    start(async () => {
      try {
        setResult(await fn(slug, values));
      } catch (error) {
        console.error(error);
        setResult({ ok: false, message: "Prišlo je do napake. Poskusite znova." });
      }
    });

  return (
    <div>
      <SchemaField name="Vsebina" schema={schema as JsonSchema} value={values} onChange={setValues} />
      <div className="sticky">
        {result?.message && <p className={`msg ${result.ok ? "" : "err"}`} role="status">{result.message}</p>}
        <div className="row">
          <button type="button" className="secondary" disabled={pending} onClick={() => run(saveContentDraft)}>Shrani osnutek</button>
          <button type="button" disabled={pending} onClick={() => run(publishContent)}>{pending ? "…" : "Objavi"}</button>
        </div>
      </div>
    </div>
  );
}
