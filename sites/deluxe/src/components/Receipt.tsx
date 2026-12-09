"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { KIND_AREA, lineTotal, money, num, priceLabel, rangeText, unitRate } from "@/lib/bill";
import type { Range } from "@/lib/bill";
import type { Content } from "@/lib/types";
import { PhoneIcon, Roof, Sparkle, Wave } from "./Icons";

type Bill = Content["bill"];

interface Props {
  r: Bill;
  phoneTel: string;
  phoneDisplay: string;
}

const MAX_COUNT = 20;
const MAX_AREA = 500;

/** Eases a number towards its target. Instant when motion is reduced. */
function useTween(target: number, instant: boolean): number {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    if (instant) {
      current.current = target;
      setValue(target);
      return;
    }
    const from = current.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number): void => {
      const k = Math.min(1, (now - t0) / 380);
      const next = k >= 1 ? target : Math.round(from + (target - from) * (1 - (1 - k) ** 3));
      current.current = next;
      setValue(next);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, instant]);
  return value;
}

/**
 * Signature component "Vaš račun": tap services and a receipt prints from the company's own price list.
 * Buttons only (no inputs). Server render and no-JS show the static price list; the interactive receipt takes over
 * after hydration. Reduced motion: no printing animation, the total changes instantly.
 */
export function Receipt({ r, phoneTel, phoneDisplay }: Props) {
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [live, setLive] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState<Record<string, number>>({});

  useEffect(() => {
    setLive(true);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const lines = r.groups.flatMap((g, gi) =>
    g.items.flatMap((it, ii) => {
      const key = `${gi}.${ii}`;
      const q = qty[key] ?? 0;
      if (q <= 0) return [];
      return [{ key, it, q, total: lineTotal(it, q), rate: unitRate(it, q), area: it.kind === KIND_AREA }];
    }),
  );
  const sub: Range = lines.reduce((a, l) => ({ min: a.min + l.total.min, max: a.max + l.total.max }), { min: 0, max: 0 });
  const floor = num(r.minimumAmount);
  const floored = lines.length > 0 && floor > 0 && sub.min < floor;
  const total: Range = lines.length === 0 ? { min: 0, max: 0 } : { min: Math.max(sub.min, floor), max: Math.max(sub.max, floor) };
  const shownMin = useTween(total.min, reduced);
  const shownMax = useTween(total.max, reduced);
  const isRange = total.min !== total.max;
  const totalText = lines.length === 0
    ? money(0)
    : isRange
      ? `${r.rangeFrom} ${money(shownMin)} ${r.rangeTo} ${money(shownMax)}`
      : money(shownMax);

  const change = (key: string, delta: number, max: number): void => {
    setQty((p) => ({ ...p, [key]: Math.min(max, Math.max(0, (p[key] ?? 0) + delta)) }));
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number): void => {
    const last = r.groups.length - 1;
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  if (!live) {
    return (
      <div className="static">
        <h3>{r.staticTitle}</h3>
        <div className="static__grid">
          {r.groups.map((g) => (
            <div key={g.name} className="static__group">
              <h4>{g.name}</h4>
              <dl>
                {g.items.map((it) => (
                  <div key={it.name} className="static__row">
                    <dt>
                      {it.name}
                      {it.detail ? <span>{it.detail}</span> : null}
                    </dt>
                    <dd>{priceLabel(it)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="static__note">{r.note}</p>
        <a className="btn btn--gold" href={`tel:${phoneTel}`} data-track>
          <PhoneIcon />
          <span>{r.callLabel} <strong>{phoneDisplay}</strong></span>
        </a>
      </div>
    );
  }

  const group = r.groups[active] ?? r.groups[0];
  const countIn = (gi: number): number => lines.filter((l) => l.key.startsWith(`${gi}.`)).length;

  return (
    <div className="deal">
      <div className="menu">
        <div className="menu__tabs" role="tablist" aria-label={r.tabsLabel}>
          {r.groups.map((g, i) => {
            const n = countIn(i);
            return (
              <button
                key={g.name}
                ref={(el) => { tabs.current[i] = el; }}
                id={`${uid}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`${uid}-panel`}
                tabIndex={i === active ? 0 : -1}
                className="menu__tab"
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {g.name}
                {n > 0 ? <span className="menu__badge">{n}</span> : null}
              </button>
            );
          })}
        </div>

        {group ? (
          <div className="menu__panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active}`}>
            <p className="menu__lead">{group.lead}</p>
            <ul className="items">
              {group.items.map((it, ii) => {
                const key = `${active}.${ii}`;
                const q = qty[key] ?? 0;
                const area = it.kind === KIND_AREA;
                const max = area ? MAX_AREA : MAX_COUNT;
                return (
                  <li key={it.name} className={`item${q > 0 ? " is-on" : ""}${area ? " item--area" : ""}`}>
                    <div className="item__text">
                      <p className="item__name">{it.name}</p>
                      {it.detail ? <p className="item__detail">{it.detail}</p> : null}
                    </div>
                    <p className="item__price">{priceLabel(it)}</p>
                    <div className="stepper" role="group" aria-label={it.name}>
                      {area ? (
                        <button type="button" className="stepper__btn stepper__btn--five" aria-label={`${r.removeFiveLabel}: ${it.name}`} disabled={q <= 0} onClick={() => change(key, -5, max)}>
                          −5
                        </button>
                      ) : null}
                      <button type="button" className="stepper__btn" aria-label={`${r.removeLabel}: ${it.name}`} disabled={q <= 0} onClick={() => change(key, -1, max)}>
                        −
                      </button>
                      <span className="stepper__val">{q}{area ? ` ${r.areaUnit}` : ""}</span>
                      <button type="button" className="stepper__btn stepper__btn--add" aria-label={`${r.addLabel}: ${it.name}`} disabled={q >= max} onClick={() => change(key, 1, max)}>
                        +
                      </button>
                      {area ? (
                        <button type="button" className="stepper__btn stepper__btn--five" aria-label={`${r.addFiveLabel}: ${it.name}`} disabled={q >= max} onClick={() => change(key, 5, max)}>
                          +5
                        </button>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="bill" id="racun-papir">
        <div className="bill__paper">
          <header className="bill__head">
            <Roof className="bill__roof" />
            <h3>{r.billTitle}</h3>
            <p>{r.billSub}</p>
            <Wave className="bill__wave" />
          </header>

          <div className="bill__lines" tabIndex={0} role="region" aria-label={r.linesLabel}>
            {lines.length === 0 ? (
              <p className="bill__empty">
                <Sparkle className="bill__emptystar" />
                {r.emptyLine}
              </p>
            ) : (
              <ul>
                {lines.map((l) => (
                  <li key={l.key} className="bill__line">
                    <div>
                      <p className="bill__name">{l.it.name}</p>
                      <p className="bill__calc">{l.area ? `${l.q} ${r.areaUnit} × ` : `${l.q} × `}{rangeText(l.rate.min, l.rate.max)}</p>
                    </div>
                    <p className="bill__amt">{rangeText(l.total.min, l.total.max)}</p>
                  </li>
                ))}
                {floored ? (
                  <li className="bill__line bill__line--floor">
                    <div>
                      <p className="bill__name">{r.minimumLabel}</p>
                      <p className="bill__calc">{r.minimumNote}</p>
                    </div>
                    <p className="bill__amt">{money(floor)}</p>
                  </li>
                ) : null}
              </ul>
            )}
          </div>

          <div className="bill__total" role="status" aria-live="polite">
            <span>{r.totalLabel}</span>
            <h4 className="bill__sum">{totalText}</h4>
          </div>
          <button type="button" className="bill__reset" onClick={() => setQty({})} disabled={lines.length === 0}>
            {r.resetLabel}
          </button>
        </div>

        <p className="bill__note">{r.note}</p>
        <div className="bill__call">
          <p>{r.callLine}</p>
          <a className="btn btn--gold" href={`tel:${phoneTel}`} data-track>
            <PhoneIcon />
            <span>{r.callLabel} <strong>{phoneDisplay}</strong></span>
          </a>
        </div>
      </div>

      {lines.length > 0 ? (
        <a className="bar" href="#racun-papir">
          <span>{r.totalLabel}</span>
          <strong>{totalText}</strong>
          <span className="bar__go">{r.barLabel} ↓</span>
        </a>
      ) : null}
    </div>
  );
}
