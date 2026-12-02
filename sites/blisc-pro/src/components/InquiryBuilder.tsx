"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { INQUIRY_KINDS, MAILTO_MAX, MESSAGE_MAX, type InquiryKind } from "@/lib/site";
import type { Content } from "@/lib/types";

interface Props {
  t: Content["inquiry"];
  email: string;
}

const FIELD_MAX = 80;

function toggle(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

/** A structured inquiry that only composes a mailto: link in the visitor's own mail program. Nothing is posted or stored. */
export function InquiryBuilder({ t, email }: Props) {
  const uid = useId();
  const [ready, setReady] = useState(false);
  const [kind, setKind] = useState<InquiryKind>("business");
  const [tasks, setTasks] = useState<string[]>([]);
  const [specials, setSpecials] = useState<string[]>([]);
  const [frequency, setFrequency] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [area, setArea] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // Before hydration (or without JavaScript) the link carries only the subject.
  useEffect(() => setReady(true), []);

  const kindLabel: Record<InquiryKind, string> = { business: t.kindBusiness, home: t.kindHome };
  const taskList = kind === "business" ? t.businessTasks : t.homeTasks;

  const selectKind = (next: InquiryKind) => {
    setKind(next);
    const allowed = next === "business" ? t.businessTasks : t.homeTasks;
    setTasks((prev) => prev.filter((p) => allowed.includes(p)));
  };

  const href = useMemo(() => {
    const base = `mailto:${email}?subject=${encodeURIComponent(t.mailSubject)}`;
    if (!ready) return base;
    const compose = (msg: string) => {
      const lines = [
        `${t.legendKind}: ${kindLabel[kind]}`,
        `${t.legendTasks}: ${tasks.length > 0 ? tasks.join(", ") : t.mailEmpty}`,
        specials.length > 0 ? `${t.legendSpecials}: ${specials.join(", ")}` : "",
        frequency ? `${t.legendFrequency}: ${frequency}` : "",
        time ? `${t.legendTime}: ${time}` : "",
        place.trim() ? `${t.fieldPlace}: ${place.trim()}` : "",
        area.trim() ? `${t.fieldArea}: ${area.trim()}` : "",
        msg.trim() ? `${t.fieldMessage}: ${msg.trim()}` : "",
        name.trim() ? `${t.fieldName}: ${name.trim()}` : "",
      ].filter(Boolean);
      const body = [t.mailGreeting, "", t.mailIntro, "", ...lines, "", t.mailSignoff].join("\n");
      return `${base}&body=${encodeURIComponent(body)}`;
    };
    // Keep the link short enough for every mail client: trim the free-text message first.
    let msg = message.slice(0, MESSAGE_MAX);
    let out = compose(msg);
    while (out.length > MAILTO_MAX && msg.length > 0) {
      msg = msg.slice(0, Math.max(0, msg.length - 40));
      out = compose(msg);
    }
    return out;
    // kindLabel is derived from `t`, which is stable per render of the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, email, t, kind, tasks, specials, frequency, time, place, area, name, message]);

  const radioProps = (group: string, value: string, current: string, set: (v: string) => void) => ({
    type: "radio" as const,
    name: `${uid}-${group}`,
    value,
    checked: current === value,
    onChange: () => set(value),
    // Radios cannot be cleared natively: clicking the chosen one again unselects it.
    onClick: () => {
      if (current === value) set("");
    },
  });

  return (
    <form className="builder" onSubmit={(e) => e.preventDefault()} noValidate>
      <fieldset className="builder__group">
        <legend>{t.legendKind}</legend>
        <div className="seg">
          {INQUIRY_KINDS.map((k) => (
            <label key={k} className="seg__opt">
              <input
                type="radio"
                name={`${uid}-kind`}
                value={k}
                checked={kind === k}
                onChange={() => selectKind(k)}
              />
              <span>{kindLabel[k]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="builder__group">
        <legend>{t.legendTasks}</legend>
        <div className="chips">
          {taskList.map((task) => (
            <label key={`${kind}-${task}`} className="chip">
              <input type="checkbox" checked={tasks.includes(task)} onChange={() => setTasks((p) => toggle(p, task))} />
              <span>{task}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="builder__group">
        <legend>{t.legendSpecials}</legend>
        <div className="chips">
          {t.specials.map((s) => (
            <label key={s} className="chip">
              <input type="checkbox" checked={specials.includes(s)} onChange={() => setSpecials((p) => toggle(p, s))} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="builder__pair">
        <fieldset className="builder__group">
          <legend>{t.legendFrequency}</legend>
          <div className="chips">
            {t.frequencies.map((f) => (
              <label key={f} className="chip">
                <input {...radioProps("freq", f, frequency, setFrequency)} />
                <span>{f}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="builder__group">
          <legend>{t.legendTime}</legend>
          <div className="chips">
            {t.times.map((v) => (
              <label key={v} className="chip">
                <input {...radioProps("time", v, time, setTime)} />
                <span>{v}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="builder__fields">
        <div className="field">
          <label htmlFor={`${uid}-place`}>{t.fieldPlace}</label>
          <input id={`${uid}-place`} type="text" value={place} maxLength={FIELD_MAX} autoComplete="off" onChange={(e) => setPlace(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-area`}>{t.fieldArea}</label>
          <input id={`${uid}-area`} type="text" inputMode="numeric" value={area} maxLength={20} autoComplete="off" onChange={(e) => setArea(e.target.value)} />
        </div>
        <div className="field field--full">
          <label htmlFor={`${uid}-name`}>{t.fieldName}</label>
          <input id={`${uid}-name`} type="text" value={name} maxLength={FIELD_MAX} autoComplete="off" onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field field--full">
          <label htmlFor={`${uid}-msg`}>{t.fieldMessage}</label>
          <textarea id={`${uid}-msg`} rows={4} value={message} maxLength={MESSAGE_MAX} onChange={(e) => setMessage(e.target.value)} />
          <span className="field__count" aria-hidden="true">
            {message.length}/{MESSAGE_MAX}
          </span>
        </div>
      </div>

      <div className="builder__send">
        <Button href={href} variant="solid" large>
          {t.button} <span aria-hidden="true">→</span>
        </Button>
        <p className="builder__summary" aria-live="polite">
          {t.summary.replace("{n}", String(tasks.length))}
        </p>
      </div>
      <p className="builder__note">{t.note}</p>
    </form>
  );
}
