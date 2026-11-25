"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { publishContent, saveContentDraft, type FormState } from "@/actions";
import { collectLeaves, matchesQuery, setIn, stable, type JsonSchema } from "@/lib/content-model";
import { IconArrowLeft, IconArrowRight, IconSearch } from "./icons";
import { SectionView } from "./section-view";
import { LeafField, type Update } from "./schema-form";

interface Props {
  slug: string;
  schema: Record<string, unknown>;
  initial: unknown;
  /** The copy the site shipped with, to mark sections the partner has changed. */
  defaults: unknown;
  /** What the live site currently shows (null until the first publish). */
  published: unknown;
}

const MAX_RESULTS = 40;
const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
const asRecord = (v: unknown): Record<string, unknown> => (typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

export function ContentEditor({ slug, schema, initial, defaults, published }: Props) {
  const root = schema as JsonSchema;
  const sections = useMemo(() => Object.entries(root.properties ?? {}), [root]);

  const [values, setValues] = useState<unknown>(initial);
  const [savedKey, setSavedKey] = useState(() => stable(initial));
  const [publishedKey, setPublishedKey] = useState(() => stable(published));
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [result, setResult] = useState<FormState | null>(null);
  const [busy, setBusy] = useState<"save" | "publish" | null>(null);
  const [pending, start] = useTransition();
  const [active, setActive] = useState(sections[0]?.[0] ?? "");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  const valuesKey = stable(values);
  const dirty = valuesKey !== savedKey;
  const unpublished = valuesKey !== publishedKey;
  const defaultsRec = asRecord(defaults);
  const valuesRec = asRecord(values);

  const update: Update = useCallback((path, next) => {
    setResult(null);
    setValues((current: unknown) => setIn(root, current, path, next));
  }, [root]);

  const go = useCallback((key: string) => {
    setActive(key);
    setQuery("");
    history.replaceState(null, "", `#${encodeURIComponent(key)}`);
    window.scrollTo({ top: 0 });
  }, []);

  // Restore the section from the URL hash after hydration.
  useEffect(() => {
    const key = decodeURIComponent(window.location.hash.slice(1));
    if (key && sections.some(([k]) => k === key)) setActive(key);
  }, [sections]);

  // Warn before losing unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const run = useCallback((kind: "save" | "publish") => {
    const snapshot = values;
    const key = stable(snapshot);
    setBusy(kind);
    start(async () => {
      try {
        const res = await (kind === "save" ? saveContentDraft : publishContent)(slug, snapshot);
        setResult(res);
        if (res.ok) {
          setSavedKey(key);
          setSavedAt(new Date());
          if (kind === "publish") setPublishedKey(key);
        }
      } catch (error) {
        console.error(error);
        setResult({ ok: false, message: "Something went wrong. Try again." });
      } finally {
        setBusy(null);
      }
    });
  }, [slug, values]);

  // Ctrl/Cmd+S saves the draft; "/" jumps to the field search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!pending) run("save");
      } else if (e.key === "/" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pending, run]);

  const idx = sections.findIndex(([k]) => k === active);
  const current = sections[idx];
  const prev = idx > 0 ? sections[idx - 1] : undefined;
  const next = idx >= 0 ? sections[idx + 1] : undefined;
  const searching = query.trim().length > 0;

  const matches = useMemo(() => {
    if (!searching) return [];
    return collectLeaves(root, values, [], [], []).filter((l) => matchesQuery(l, query));
  }, [searching, root, values, query]);

  const state = dirty ? "dirty" : unpublished ? "unpublished" : "live";
  const stateText =
    busy === "save" ? "Saving…" : busy === "publish" ? "Publishing…"
    : dirty ? "Unsaved changes"
    : unpublished ? `Draft saved${savedAt ? ` at ${timeFmt.format(savedAt)}` : ""} · not published yet`
    : savedAt ? `Published at ${timeFmt.format(savedAt)}` : "Live site is up to date";

  return (
    <div className="editor">
      <aside className="ed-side">
        <div className="search">
          <IconSearch />
          <input
            ref={searchRef}
            type="search"
            value={query}
            placeholder="Find a field…  ( / )"
            aria-label="Find a field by label or text"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setQuery("")}
          />
        </div>
        <nav className="ed-nav" aria-label="Sections">
          {sections.map(([key, child]) => {
            const edited = stable(valuesRec[key]) !== stable(defaultsRec[key]);
            return (
              <button
                key={key}
                type="button"
                aria-current={!searching && key === active ? "true" : undefined}
                onClick={() => go(key)}
              >
                <span>{child.label ?? key}</span>
                {edited && <span className="dot" role="img" aria-label="Edited from the original copy" title="Edited from the original copy" />}
              </button>
            );
          })}
        </nav>
      </aside>

      <div>
        <div className="ed-pane" key={searching ? "search" : active} ref={paneRef}>
          {searching ? (
            <>
              <header>
                <h2>{matches.length === 0 ? "No fields match" : `${matches.length}${matches.length > MAX_RESULTS ? "+" : ""} matching ${matches.length === 1 ? "field" : "fields"}`}</h2>
                <p>Searching labels and current text. Press Escape to go back.</p>
              </header>
              <div className="results">
                {matches.slice(0, MAX_RESULTS).map((leaf) => (
                  <LeafField
                    key={leaf.path.join(".")}
                    schema={leaf.schema}
                    value={valueAt(values, leaf.path)}
                    path={leaf.path}
                    label={leaf.label}
                    crumb={leaf.crumbs.join(" › ")}
                    update={update}
                  />
                ))}
              </div>
              {matches.length === 0 && <p className="empty-state">Try a different word, or pick a section on the left.</p>}
            </>
          ) : current ? (
            <>
              <header>
                <h2 style={{ fontSize: "1.35rem" }}>{current[1].label ?? current[0]}</h2>
              </header>
              <SectionView key={current[0]} schema={current[1]} value={valuesRec[current[0]]} path={[current[0]]} label={current[1].label ?? current[0]} update={update} />
              <nav className="ed-pager" aria-label="Section navigation">
                {prev ? <button type="button" className="secondary" onClick={() => go(prev[0])}><IconArrowLeft />{prev[1].label ?? prev[0]}</button> : <span />}
                {next ? <button type="button" className="secondary" onClick={() => go(next[0])}>{next[1].label ?? next[0]}<IconArrowRight /></button> : <span />}
              </nav>
            </>
          ) : null}
        </div>

        <div className="savebar">
          {result?.message && <p className={`msg ${result.ok ? "ok" : "err"}`} role="status">{result.message}</p>}
          <div className="savebar-row">
            <span className="state" data-s={state} aria-live="polite">{stateText}</span>
            <div className="row">
              <button type="button" className="secondary" disabled={pending || !dirty} aria-busy={busy === "save"} onClick={() => run("save")}>
                {busy === "save" ? "Saving…" : "Save draft"}
              </button>
              <button type="button" disabled={pending || (!dirty && !unpublished)} aria-busy={busy === "publish"} onClick={() => run("publish")}>
                {busy === "publish" ? "Publishing…" : "Publish"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function valueAt(root: unknown, path: ReadonlyArray<string | number>): unknown {
  let cur = root;
  for (const key of path) {
    if (cur === null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string | number, unknown>)[key];
  }
  return cur;
}
