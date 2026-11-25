"use client";

import { useId, useState } from "react";
import { blank, childLabel, itemLabel, summaryOf, typeOf, type JsonSchema, type Path } from "@/lib/content-model";
import { IconChevron, IconDown, IconPlus, IconTrash, IconUp } from "./icons";

export type { JsonSchema } from "@/lib/content-model";
export type Update = (path: Path, next: unknown) => void;

interface NodeProps {
  schema: JsonSchema;
  value: unknown;
  path: Path;
  label: string;
  update: Update;
  /** Skip this node's own heading: the surrounding pane or list item already shows it. */
  bare?: boolean;
}

const asRecord = (v: unknown): Record<string, unknown> => (typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

/** Renders one field of the site's content schema; objects and lists nest. */
export function FieldNode(props: NodeProps) {
  const { schema, value, path, label, update, bare } = props;
  switch (typeOf(schema)) {
    case "object":
      if (schema.kind === "title") return <TitleField {...props} />;
      if (schema.kind === "image") return <ImageField {...props} />;
      return bare ? (
        <ObjectFields schema={schema} value={value} path={path} update={update} />
      ) : (
        <section className="group">
          <h3>{label}</h3>
          <ObjectFields schema={schema} value={value} path={path} update={update} />
        </section>
      );
    case "array":
      return <ListField {...props} />;
    default:
      return <LeafField schema={schema} value={value} path={path} label={label} update={update} />;
  }
}

export function ObjectFields({ schema, value, path, update }: { schema: JsonSchema; value: unknown; path: Path; update: Update }) {
  const obj = asRecord(value);
  return (
    <>
      {Object.entries(schema.properties ?? {}).map(([key, child]) => (
        <FieldNode key={key} schema={child} value={obj[key]} path={[...path, key]} label={childLabel(schema, key, child)} update={update} />
      ))}
    </>
  );
}

/** A single text / number / checkbox field. */
export function LeafField({ schema, value, path, label, update, crumb, compact }: Omit<NodeProps, "bare"> & { crumb?: string; compact?: boolean }) {
  const id = useId();
  const kind = typeOf(schema);

  if (kind === "boolean") {
    return (
      <div className="field check">
        <input id={id} type="checkbox" checked={Boolean(value)} onChange={(e) => update(path, e.target.checked)} />
        <label htmlFor={id}>{label}</label>
      </div>
    );
  }
  if (kind === "number" || kind === "integer") {
    return (
      <div className="field">
        {crumb && <span className="crumb">{crumb}</span>}
        <label htmlFor={id}>{label}</label>
        <input id={id} type="number" value={typeof value === "number" ? value : 0} onChange={(e) => update(path, Number(e.target.value))} />
      </div>
    );
  }

  const text = typeof value === "string" ? value : "";
  const max = schema.maxLength;
  const multiline = schema.kind === "textarea";
  const near = max !== undefined && text.length >= max * 0.85;
  return (
    <div className="field" data-near={near || undefined}>
      {crumb && <span className="crumb">{crumb}</span>}
      <label htmlFor={id} className={compact ? "sr" : undefined}>{label}</label>
      {multiline ? (
        <textarea id={id} value={text} maxLength={max} onChange={(e) => update(path, e.target.value)} />
      ) : (
        <input id={id} value={text} maxLength={max} onChange={(e) => update(path, e.target.value)} />
      )}
      {max !== undefined && <span className="count" aria-hidden="true">{text.length}/{max}</span>}
    </div>
  );
}

/** `title()` helper: heading with an optional highlighted italic part, with a live preview. */
function TitleField({ schema, value, path, label, update }: NodeProps) {
  const v = asRecord(value);
  const str = (k: string) => (typeof v[k] === "string" ? (v[k] as string) : "");
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="sub-fields">
        {Object.entries(schema.properties ?? {}).map(([key, child]) => (
          <LeafField key={key} schema={{ ...child, kind: "text" }} value={v[key]} path={[...path, key]} label={childLabel(schema, key, child)} update={update} />
        ))}
      </div>
      <p className="title-preview" aria-label="Preview">
        {str("before")}{str("em") && <em>{str("em")}</em>}{str("after")}
      </p>
    </div>
  );
}

/** `image()` helper: URL + alt text. */
function ImageField({ schema, value, path, label, update }: NodeProps) {
  const v = asRecord(value);
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="sub-fields">
        {Object.entries(schema.properties ?? {}).map(([key, child]) => (
          <LeafField key={key} schema={{ ...child, kind: "text" }} value={v[key]} path={[...path, key]} label={childLabel(schema, key, child)} update={update} />
        ))}
      </div>
    </div>
  );
}

/** Repeatable items: object items collapse into one-line rows, plain text items edit inline. */
function ListField({ schema, value, path, label, update, bare }: NodeProps) {
  const arr = Array.isArray(value) ? (value as unknown[]) : [];
  const item = schema.items ?? {};
  const primitive = typeOf(item) !== "object";
  const name = itemLabel(schema);
  const full = schema.maxItems !== undefined && arr.length >= schema.maxItems;
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  const [removed, setRemoved] = useState<{ index: number; value: unknown } | null>(null);
  const baseId = useId();

  const commit = (next: unknown[], nextOpen: ReadonlySet<number> = open) => {
    setOpen(nextOpen);
    update(path, next);
  };
  const toggle = (i: number) => {
    const next = new Set(open);
    if (!next.delete(i)) next.add(i);
    setOpen(next);
  };
  const move = (i: number, j: number) => {
    const next = [...arr];
    [next[i], next[j]] = [next[j] as unknown, next[i] as unknown];
    const nextOpen = new Set(open);
    const wasI = nextOpen.delete(i);
    const wasJ = nextOpen.delete(j);
    if (wasI) nextOpen.add(j);
    if (wasJ) nextOpen.add(i);
    commit(next, nextOpen);
  };
  const remove = (i: number) => {
    setRemoved({ index: i, value: arr[i] });
    const nextOpen = new Set<number>();
    for (const n of open) if (n !== i) nextOpen.add(n > i ? n - 1 : n);
    commit(arr.filter((_, k) => k !== i), nextOpen);
  };
  const undo = () => {
    if (!removed) return;
    const next = [...arr];
    next.splice(Math.min(removed.index, next.length), 0, removed.value);
    setRemoved(null);
    commit(next, new Set([...open].map((n) => (n >= removed.index ? n + 1 : n))));
  };
  const add = () => {
    setRemoved(null);
    commit([...arr, blank(item)], primitive ? open : new Set([...open, arr.length]));
  };

  return (
    <div className="list">
      <div className="list-head">
        {bare ? (
          <span className="hint">{arr.length}{schema.maxItems ? ` of ${schema.maxItems}` : ""} {arr.length === 1 ? "item" : "items"}</span>
        ) : (
          <h3>{label}<small>{arr.length}{schema.maxItems ? `/${schema.maxItems}` : ""}</small></h3>
        )}
        {!primitive && arr.length > 2 && (
          <div className="row">
            <button type="button" className="ghost sm" onClick={() => setOpen(new Set(arr.map((_, i) => i)))}>Expand all</button>
            <button type="button" className="ghost sm" onClick={() => setOpen(new Set())}>Collapse all</button>
          </div>
        )}
      </div>

      {arr.length === 0 ? (
        <p className="list-empty">Nothing here yet.</p>
      ) : (
        <ul className="items">
          {arr.map((v, i) => {
            const bodyId = `${baseId}-${i}`;
            const isOpen = open.has(i);
            const summary = summaryOf(item, v);
            const actions = (
              <div className="item-actions">
                <button type="button" className="ghost icon" disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Move ${name} ${i + 1} up`} title="Move up"><IconUp /></button>
                <button type="button" className="ghost icon" disabled={i === arr.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move ${name} ${i + 1} down`} title="Move down"><IconDown /></button>
                <button type="button" className="ghost icon" onClick={() => remove(i)} aria-label={`Remove ${name} ${i + 1}`} title="Remove"><IconTrash /></button>
              </div>
            );
            if (primitive) {
              return (
                <li key={i} className="item prim">
                  <span className="item-n">{i + 1}</span>
                  <LeafField compact schema={item} value={v} path={[...path, i]} label={`${name} ${i + 1}`} update={update} />
                  {actions}
                </li>
              );
            }
            return (
              <li key={i} className="item" data-open={isOpen}>
                <div className="item-head">
                  <button type="button" className="item-toggle" aria-expanded={isOpen} aria-controls={bodyId} onClick={() => toggle(i)}>
                    <IconChevron />
                    <span className="item-n">{i + 1}</span>
                    <span className={`item-title${summary ? "" : " empty"}`}>{summary || `Empty ${name.toLowerCase()}`}</span>
                  </button>
                  {actions}
                </div>
                {isOpen && (
                  <div id={bodyId} className="item-body">
                    <FieldNode bare schema={item} value={v} path={[...path, i]} label={`${name} ${i + 1}`} update={update} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <div className="list-foot">
        <button type="button" className="secondary sm" disabled={full} onClick={add}><IconPlus />Add {name.toLowerCase()}</button>
        {full && <span className="hint">Limit reached</span>}
        {removed && (
          <span className="hint" role="status">
            {name} removed. <button type="button" className="link-btn" onClick={undo}>Undo</button>
          </span>
        )}
      </div>
    </div>
  );
}
