"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { ChangeEvent, ReactNode, RefObject } from "react";
import { btnClass } from "@/components/Btn";
import { ChipGroup } from "@/components/ChipGroup";
import { Icon } from "@/components/Icon";
import { OrderSheet } from "@/components/OrderSheet";
import type { SheetLine } from "@/components/OrderSheet";
import { buildMailto } from "@/lib/mailto";
import { ANCHORS, FREQ_IDS, KIND_IDS, PRESELECT_EVENT, SPACE_IDS } from "@/lib/site";
import type { FreqId, KindId, PreselectDetail, SpaceId } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  t: Content["inquiry"];
  email: string;
  phoneDisplay: string;
  phoneTel: string;
  /** Plain mailto: link for visitors without JavaScript. */
  fallbackHref: string;
  /** Eyebrow, heading and intro (rendered by the server component). */
  head: ReactNode;
  /** Contact card (rendered by the server component). */
  aside: ReactNode;
}

type Group = "space" | "kind" | "contact";

interface Values {
  space: SpaceId | null;
  kind: KindId | null;
  freq: FreqId | null;
  place: string;
  name: string;
  phone: string;
  company: string;
  note: string;
}

const EMPTY: Values = { space: null, kind: null, freq: null, place: "", name: "", phone: "", company: "", note: "" };

const showsFrequency = (kind: KindId | null): boolean => kind === "regular" || kind === "unsure";

const clip = (s: string, n: number): string => (s.length > n ? `${s.slice(0, n).trimEnd()}…` : s);

export function WorkOrderBuilder({ t, email, phoneDisplay, phoneTel, fallbackHref, head, aside }: Props) {
  // `live` follows every keystroke; `shown` (what the sheet and the screen reader see) catches up on blur or change.
  const [live, setLive] = useState<Values>(EMPTY);
  const [shown, setShown] = useState<Values>(EMPTY);
  const [error, setError] = useState<Group | null>(null);
  const errorId = useId();

  const sectionRef = useRef<HTMLDivElement>(null);
  const spaceLegend = useRef<HTMLLegendElement>(null);
  const kindLegend = useRef<HTMLLegendElement>(null);
  const freqLegend = useRef<HTMLLegendElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);

  const spaceOptions = useMemo(() => SPACE_IDS.map((id, i) => ({ id, label: t.space[i]?.label ?? "" })), [t.space]);
  const kindOptions = useMemo(() => KIND_IDS.map((id, i) => ({ id, label: t.kind[i]?.label ?? "" })), [t.kind]);
  const freqOptions = useMemo(() => FREQ_IDS.map((id, i) => ({ id, label: t.freq[i]?.label ?? "" })), [t.freq]);

  const labelOf = useCallback(
    (options: ReadonlyArray<{ id: string; label: string }>, id: string | null): string =>
      options.find((o) => o.id === id)?.label ?? "",
    [],
  );

  const patch = useCallback((next: Partial<Values>, commit: boolean) => {
    setLive((prev) => ({ ...prev, ...next }));
    if (commit) setShown((prev) => ({ ...prev, ...next }));
    setError(null);
  }, []);

  const commitText = useCallback(() => setShown(live), [live]);

  // The frequency group is hidden for one-off cleaning, so a leftover answer must not leak into the order.
  const effective = useCallback(
    (v: Values): Values => (showsFrequency(v.kind) ? v : { ...v, freq: null }),
    [],
  );
  const view = effective(shown);

  const ready = view.space !== null && view.kind !== null && (view.name.trim() !== "" || view.phone.trim() !== "");

  const client = [view.name.trim(), view.company.trim()].filter(Boolean).join(", ");
  const lines: SheetLine[] = [
    { key: "client", label: t.sheet.client, value: client },
    { key: "object", label: t.sheet.object, value: labelOf(spaceOptions, view.space) },
    { key: "kind", label: t.sheet.kind, value: labelOf(kindOptions, view.kind) },
    { key: "freq", label: t.sheet.freq, value: labelOf(freqOptions, view.freq) },
    { key: "place", label: t.sheet.place, value: view.place.trim() },
    { key: "phone", label: t.sheet.phone, value: view.phone.trim() },
    { key: "note", label: t.sheet.note, value: clip(view.note.trim().replace(/\s+/g, " "), 70) },
  ];

  // Announced politely, and only when a value is committed (not on every keystroke).
  const summary = [t.sheet.title, ...lines.filter((l) => l.value !== "").map((l) => `${l.label}: ${l.value}`), ready ? t.sheet.stamp : ""]
    .filter(Boolean)
    .join(". ");

  const focusFirstUnanswered = useCallback(
    (v: Values) => {
      const target: RefObject<HTMLElement | null> | null =
        v.space === null
          ? spaceLegend
          : v.kind === null
            ? kindLegend
            : showsFrequency(v.kind) && v.freq === null
              ? freqLegend
              : nameInput;
      target?.current?.focus({ preventScroll: true });
    },
    [],
  );

  // Service rows fire `pacom:preselect` ({ space?, kind? }).
  useEffect(() => {
    const onPreselect = (event: Event) => {
      const detail = (event as CustomEvent<PreselectDetail>).detail ?? {};
      const next: Values = {
        ...live,
        space: detail.space ?? live.space,
        kind: detail.kind ?? live.kind,
      };
      setLive(next);
      setShown((prev) => ({ ...prev, space: detail.space ?? prev.space, kind: detail.kind ?? prev.kind }));
      setError(null);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(ANCHORS.inquiry)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      window.history.replaceState(null, "", `#${ANCHORS.inquiry}`);
      window.setTimeout(() => focusFirstUnanswered(next), reduced ? 0 : 450);
    };
    window.addEventListener(PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_EVENT, onPreselect);
  }, [live, focusFirstUnanswered]);

  const send = useCallback(() => {
    const v = effective(live);
    let problem: Group | null = null;
    if (v.space === null) problem = "space";
    else if (v.kind === null) problem = "kind";
    else if (v.name.trim() === "" && v.phone.trim() === "") problem = "contact";
    if (problem) {
      setError(problem);
      window.setTimeout(() => {
        if (problem === "space") spaceLegend.current?.focus();
        else if (problem === "kind") kindLegend.current?.focus();
        else (v.name.trim() === "" ? nameInput : phoneInput).current?.focus();
      }, 0);
      return;
    }
    setShown(live);
    const clientName = [v.name.trim(), v.company.trim()].filter(Boolean).join(", ");
    const entries: Array<{ label: string; value: string; flexible?: boolean }> = [
      { label: t.sheet.client, value: clientName },
      { label: t.sheet.object, value: labelOf(spaceOptions, v.space) },
      { label: t.sheet.kind, value: labelOf(kindOptions, v.kind) },
      { label: t.sheet.freq, value: labelOf(freqOptions, v.freq) },
      { label: t.sheet.place, value: v.place.trim() },
      { label: t.sheet.phone, value: v.phone.trim() },
      { label: t.sheet.note, value: v.note.trim(), flexible: true },
    ].filter((l) => l.value !== "");
    const href = buildMailto({
      email,
      subject: t.mail.subject,
      greeting: t.mail.greeting,
      intro: t.mail.intro,
      lines: entries,
      signoff: t.mail.signoff,
      name: v.name.trim() || undefined,
    });
    // The only thing this form ever does: hand the filled order to the visitor's own mail program.
    window.location.href = href;
  }, [live, effective, t, email, spaceOptions, kindOptions, freqOptions, labelOf]);

  const reset = useCallback(() => {
    setLive(EMPTY);
    setShown(EMPTY);
    setError(null);
  }, []);

  const text = (key: "place" | "name" | "phone" | "company") => ({
    value: live[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) => patch({ [key]: e.target.value } as Partial<Values>, false),
    onBlur: commitText,
  });

  const liveView = effective(live);

  return (
    <div className="inq__grid" ref={sectionRef}>
      <div className="inq__main">
        {head}
        <form className="form" noValidate onSubmit={(e) => e.preventDefault()}>
          <ChipGroup
            name="space"
            legend={t.spaceLegend}
            options={spaceOptions}
            value={live.space}
            onChange={(id) => patch({ space: id as SpaceId }, true)}
            legendRef={spaceLegend}
            error={error === "space" ? t.errors.space : undefined}
            describedBy={`${errorId}-space`}
          />
          <ChipGroup
            name="kind"
            legend={t.kindLegend}
            options={kindOptions}
            value={live.kind}
            onChange={(id) => patch({ kind: id as KindId }, true)}
            legendRef={kindLegend}
            error={error === "kind" ? t.errors.kind : undefined}
            describedBy={`${errorId}-kind`}
          />
          {showsFrequency(live.kind) ? (
            <ChipGroup
              name="freq"
              legend={t.freqLegend}
              options={freqOptions}
              value={liveView.freq}
              onChange={(id) => patch({ freq: id as FreqId }, true)}
              legendRef={freqLegend}
            />
          ) : null}

          <div className="fields">
            <label className="field">
              <span>{t.fields.place}</span>
              <input type="text" name="place" autoComplete="address-level2" placeholder={t.fields.placePlaceholder} {...text("place")} />
            </label>
            <label className="field">
              <span>{t.fields.name}</span>
              <input
                ref={nameInput}
                type="text"
                name="name"
                autoComplete="name"
                aria-invalid={error === "contact"}
                aria-describedby={error === "contact" ? `${errorId}-contact` : undefined}
                {...text("name")}
              />
            </label>
            <label className="field">
              <span>{t.fields.phone}</span>
              <input
                ref={phoneInput}
                type="tel"
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                aria-invalid={error === "contact"}
                aria-describedby={error === "contact" ? `${errorId}-contact` : undefined}
                {...text("phone")}
              />
            </label>
            <label className="field">
              <span>{t.fields.company}</span>
              <input type="text" name="company" autoComplete="organization" {...text("company")} />
            </label>
            <label className="field field--wide">
              <span>{t.fields.note}</span>
              <textarea
                name="note"
                rows={3}
                value={live.note}
                onChange={(e) => patch({ note: e.target.value }, false)}
                onBlur={commitText}
              />
            </label>
            {error === "contact" ? (
              <p id={`${errorId}-contact`} className="err field--wide" role="alert">
                {t.errors.contact}
              </p>
            ) : null}
          </div>

          {/* Compact summary above the send button; the full sheet sits in the sticky column from 1024px up. */}
          <OrderSheet sheet={t.sheet} lines={lines} ready={ready} variant="compact" />

          <div className="send">
            <button type="button" className={`${btnClass("primary")} js-only`} onClick={send}>
              <span>{t.send}</span>
              <Icon name="arrow" size={18} />
            </button>
            <a className={`${btnClass("primary")} nojs-only`} href={fallbackHref}>
              <span>{t.send}</span>
              <Icon name="arrow" size={18} />
            </a>
            <a className="tlink send__call" href={`tel:${phoneTel}`}>
              <span>{`${t.callAlt} ${phoneDisplay}`}</span>
            </a>
            <button type="button" className="send__reset js-only" onClick={reset}>
              {t.reset}
            </button>
          </div>
          <p className="send__hint">{t.sendHint}</p>
          <p className="sr-only" aria-live="polite">
            {summary}
          </p>
        </form>
      </div>
      <div className="inq__side">
        <OrderSheet sheet={t.sheet} lines={lines} ready={ready} variant="side" />
        {aside}
      </div>
    </div>
  );
}
