"use client";

import { useState } from "react";
import { childLabel, typeOf, type JsonSchema, type Path } from "@/lib/content-model";
import { IconChevron } from "./icons";
import { FieldNode, type Update } from "./schema-form";

interface Props {
  schema: JsonSchema;
  value: unknown;
  path: Path;
  label: string;
  update: Update;
}

type Entry = [key: string, schema: JsonSchema];
type Segment = { prefix: string | null; entries: Entry[] };

const asRecord = (v: unknown): Record<string, unknown> => (typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
const prefixOf = (label: string): string | null => {
  const i = label.indexOf(":");
  return i > 0 ? label.slice(0, i).trim() : null;
};
const stripPrefix = (label: string): string => {
  const rest = label.slice(label.indexOf(":") + 1).trim();
  return rest ? rest[0]!.toUpperCase() + rest.slice(1) : label;
};

/** Consecutive fields labelled "Group: name" fold into one group; everything else stays flat. */
function segments(parent: JsonSchema, entries: Entry[]): Segment[] {
  const out: Segment[] = [];
  for (const entry of entries) {
    const prefix = prefixOf(childLabel(parent, entry[0], entry[1]));
    const last = out.at(-1);
    if (last && last.prefix === prefix && prefix !== null) last.entries.push(entry);
    else out.push({ prefix, entries: [entry] });
  }
  // A "group" of one field is just a field.
  return out.flatMap((s) => (s.prefix !== null && s.entries.length < 2 ? s.entries.map((e) => ({ prefix: null, entries: [e] })) : [s]));
}

/**
 * One section of the content: plain fields first, lists on their own tab, and runs of
 * "Group: field" labels folded away, so a section with dozens of fields stays scannable.
 */
export function SectionView({ schema, value, path, label, update }: Props) {
  const isPlainObject = typeOf(schema) === "object" && schema.kind !== "title" && schema.kind !== "image";
  const entries = Object.entries(schema.properties ?? {}) as Entry[];
  const lists = entries.filter(([, c]) => typeOf(c) === "array");
  const rest = entries.filter(([, c]) => typeOf(c) !== "array");
  const tabbed = isPlainObject && lists.length > 0 && rest.length > 0;
  const [tab, setTab] = useState<string>(() => (tabbed && rest.length > 8 ? (lists[0]?.[0] ?? "") : ""));

  if (!isPlainObject) return <FieldNode bare schema={schema} value={value} path={path} label={label} update={update} />;
  const obj = asRecord(value);
  const fold = rest.length > 8;

  const renderEntries = (list: Entry[]) =>
    segments(schema, list).map((seg) =>
      seg.prefix === null ? (
        seg.entries.map(([key, child]) => (
          <FieldNode key={key} schema={child} value={obj[key]} path={[...path, key]} label={childLabel(schema, key, child)} update={update} />
        ))
      ) : (
        <details key={seg.entries[0]![0]} className="fold" open={!fold}>
          <summary>
            <IconChevron />
            {seg.prefix}
            <small>{seg.entries.length} fields</small>
          </summary>
          <div className="fold-body">
            {seg.entries.map(([key, child]) => (
              <FieldNode key={key} schema={child} value={obj[key]} path={[...path, key]} label={stripPrefix(childLabel(schema, key, child))} update={update} />
            ))}
          </div>
        </details>
      ),
    );

  if (!tabbed) return <>{renderEntries(entries)}</>;

  const showText = tab === "";
  const activeList = lists.find(([k]) => k === tab);
  return (
    <>
      <div className="tabs" role="group" aria-label="Part of this section">
        <button type="button" aria-pressed={showText} onClick={() => setTab("")}>Text<small>{rest.length}</small></button>
        {lists.map(([key, child]) => (
          <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>
            {childLabel(schema, key, child)}<small>{Array.isArray(obj[key]) ? (obj[key] as unknown[]).length : 0}</small>
          </button>
        ))}
      </div>
      {showText
        ? renderEntries(rest)
        : activeList && <FieldNode bare schema={activeList[1]} value={obj[activeList[0]]} path={[...path, activeList[0]]} label={childLabel(schema, activeList[0], activeList[1])} update={update} />}
    </>
  );
}
