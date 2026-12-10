"use client";

import { useId, useState, type CSSProperties } from "react";
import type { Content } from "@/lib/types";
import { DropMark, LockIcon, PhoneIcon, TickIcon } from "./Icons";

type WeekText = Content["week"];

interface Props {
  w: WeekText;
  phoneTel: string;
  phoneDisplay: string;
}

type FreqKey = "daily" | "twice" | "weekly" | "biweekly" | "monthly";
const FREQS: FreqKey[] = ["daily", "twice", "weekly", "biweekly", "monthly"];
type SpaceKey = "office" | "stairs" | "home";
const SPACES: SpaceKey[] = ["office", "stairs", "home"];

/** Which preselected rhythm each space starts with (index into FREQS). Only an example, the buttons change it. */
const START: Record<SpaceKey, FreqKey> = { office: "twice", stairs: "weekly", home: "weekly" };

const WEEKS = 4;
const DAYS = 6;

/**
 * Example pattern of cleaning days: [week, day] pairs, day 0 = Pon ... 5 = Sob. These are illustrations of the
 * firm's "po dogovoru 1-7x/teden"; the real days are agreed with the customer (said on the page and in HANDOFF).
 */
function pattern(freq: FreqKey): Set<string> {
  const out = new Set<string>();
  for (let wk = 0; wk < WEEKS; wk++) {
    for (let d = 0; d < DAYS; d++) {
      const hit =
        freq === "daily" ||
        (freq === "twice" && (d === 1 || d === 4)) ||
        (freq === "weekly" && d === 3) ||
        (freq === "biweekly" && d === 2 && (wk === 0 || wk === 2)) ||
        (freq === "monthly" && d === 4 && wk === 0);
      if (hit) out.add(`${wk}-${d}`);
    }
  }
  return out;
}

const freqLabel = (w: WeekText, k: FreqKey): string =>
  ({ daily: w.freqDaily, twice: w.freqTwice, weekly: w.freqWeekly, biweekly: w.freqBiweekly, monthly: w.freqMonthly })[k];

/**
 * Signature component "Vaš teden s Kristino": pick a space (Pisarna / Stopnišče / Dom) and a rhythm; a month of
 * tiles fills with drops and that space's tasks tick off one by one. Buttons only, no form, nothing stored.
 * Reduced motion: tiles and ticks appear without animation (CSS).
 */
export function Week({ w, phoneTel, phoneDisplay }: Props) {
  const uid = useId();
  const [space, setSpace] = useState<SpaceKey>("office");
  const [freqs, setFreqs] = useState<Record<SpaceKey, FreqKey>>({ ...START });
  const freq = freqs[space];
  const cur = w[space];
  const done = pattern(freq);

  const rows = Array.from({ length: WEEKS }, (_, wk) => wk);
  let n = 0;

  return (
    <div className="week">
      <div className="week__controls">
        <div className="week__tabs" role="tablist" aria-label={w.tabsLabel}>
          {SPACES.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              id={`${uid}-tab-${k}`}
              aria-selected={space === k}
              aria-controls={`${uid}-panel`}
              tabIndex={space === k ? 0 : -1}
              className={space === k ? "wtab is-on" : "wtab"}
              onClick={() => setSpace(k)}
              onKeyDown={(e) => {
                const i = SPACES.indexOf(k);
                const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                if (!next) return;
                e.preventDefault();
                const target = SPACES[(i + next + SPACES.length) % SPACES.length];
                if (!target) return;
                setSpace(target);
                document.getElementById(`${uid}-tab-${target}`)?.focus();
              }}
            >
              <span className="wtab__name">{w[k].name}</span>
              <span className="wtab__lead">{w[k].lead}</span>
            </button>
          ))}
        </div>

        <p className="week__label" id={`${uid}-freq`}>{w.freqLabel}</p>
        <div className="week__freqs" role="group" aria-labelledby={`${uid}-freq`}>
          {FREQS.map((k) => (
            <button
              key={k}
              type="button"
              className={freq === k ? "pill is-on" : "pill"}
              aria-pressed={freq === k}
              onClick={() => setFreqs((f) => ({ ...f, [space]: k }))}
            >
              {freqLabel(w, k)}
            </button>
          ))}
        </div>
        <p className="week__other">{w.freqOther}</p>

      </div>

      <div className="planner" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${space}`}>
        <div className="planner__head">
          <div>
            <p className="planner__space">{cur.name}</p>
            <p className="planner__lead">{cur.lead}</p>
          </div>
          <div className="planner__count">
            <h3 key={`${space}-${freq}`} aria-live="polite">{done.size}</h3>
            <p>{w.countLabel}</p>
          </div>
        </div>

        <div className="cal" role="group" aria-label={w.calendarLabel}>
          <span className="cal__corner" aria-hidden="true" />
          {w.days.map((d) => (
            <span key={d} className="cal__day">{d}</span>
          ))}
          {rows.map((wk) => (
            <div className="cal__row" key={wk}>
              <span className="cal__week">{wk + 1}. {w.weekWord}</span>
              {w.days.map((d, di) => {
                const on = done.has(`${wk}-${di}`);
                const idx = on ? n++ : 0;
                return on ? (
                  <span
                    key={`${space}-${freq}-${d}`}
                    className="tile is-done"
                    style={{ "--i": idx } as CSSProperties}
                    role="img"
                    aria-label={`${w.doneLabel}: ${d}, ${wk + 1}. ${w.weekWord}`}
                  >
                    <DropMark />
                  </span>
                ) : (
                  <span key={`${space}-${freq}-${d}`} className="tile" />
                );
              })}
            </div>
          ))}
        </div>
        <p className="planner__note">{w.calendarNote}</p>

        <div className="planner__tasks">
          <p className="planner__when"><span>{w.whenLabel}</span> {cur.when}</p>
          <p className="week__label">{w.tasksLabel}</p>
          <ul className="tasks" key={space}>
            {cur.tasks.map((task, i) => (
              <li key={task} style={{ "--i": i } as CSSProperties}>
                <span className="tasks__box"><TickIcon /></span>
                {task}
              </li>
            ))}
          </ul>
          {cur.note ? (
            <p className="planner__lock">
              {space !== "stairs" ? <LockIcon /> : null}
              <span>{cur.note}</span>
            </p>
          ) : null}
        </div>
      </div>
      <div className="week__call">
        <p className="week__price">{w.priceNote}</p>
        <p className="week__callline">{w.callLine}</p>
        <a className="btn btn--pink" href={`tel:${phoneTel}`} data-track>
          <PhoneIcon />
          <span>{w.callLabel} <strong>{phoneDisplay}</strong></span>
        </a>
      </div>
    </div>
  );
}
