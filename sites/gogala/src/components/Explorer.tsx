"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Content } from "@/content";
import shaft from "@/assets/jasek-arhiv.jpg";
import pipe from "@/assets/cev-arhiv.jpg";

const methodKeys = ["drain", "line", "camera"] as const;
const views = { drain: null, line: shaft, camera: pipe };

export function Explorer({ methods }: { methods: Content["methods"] }) {
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState(0);
  const options = methodKeys.filter((key) => methods[key].tab.trim() && methods[key].title.trim());
  const key = options[selected] ?? options[0];

  if (!key) return null;
  const selection = methods[key];
  const photo = views[key];

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % options.length;
    else if (event.key === "ArrowLeft") next = (index + options.length - 1) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;

    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="methods" id="storitve" data-section="methods" aria-labelledby="methods-title">
      <div className="wrap methods__inner">
        <header className="methods__heading">
          <h2 id="methods-title">{methods.title}</h2>
          <p>{methods.intro}</p>
        </header>
        <div className="method-console">
          <div className="method-tabs" role="tablist" aria-label={methods.tabsLabel}>
            {options.map((option, index) => (
              <button
                key={option}
                className="method-tab"
                type="button"
                role="tab"
                id={`${id}-${option}`}
                aria-controls={`${id}-panel`}
                aria-selected={option === key}
                tabIndex={option === key ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                ref={(element) => { tabs.current[index] = element; }}
              >
                <span className={`method-mark method-mark--${option}`} aria-hidden="true" />
                {methods[option].tab}
              </button>
            ))}
          </div>
          <div className="method-panel" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${key}`} tabIndex={0} data-method={key}>
            <figure className="method-panel__view">
              <div className="port">
                <span className="port__lugs" aria-hidden="true" />
                <div className="port__bore" key={key}>
                  {photo ? (
                    <Image className="port__photo" src={photo} alt={selection.alt} fill sizes="(max-width: 520px) 205px, 270px" />
                  ) : (
                    <div className="spiral-drawing" role="img" aria-label={selection.alt}>
                      <span className="spiral-drawing__pipe" aria-hidden="true" />
                      <span className="spiral-drawing__collars" aria-hidden="true" />
                      <span className="spiral-drawing__cable" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <span className="port__index" aria-hidden="true"><i /></span>
              </div>
              {selection.caption ? <figcaption>{selection.caption}</figcaption> : null}
            </figure>
            <div className="method-panel__copy">
              <span className={`method-readout method-mark method-mark--${key}`} aria-hidden="true" />
              <h3>{selection.title}</h3>
              <p>{selection.body}</p>
            </div>
          </div>
        </div>
        <noscript>
          <ul className="no-script-methods">
            {options.map((option) => (
              <li key={option}><h3>{methods[option].title}</h3><p>{methods[option].body}</p></li>
            ))}
          </ul>
        </noscript>
      </div>
    </section>
  );
}
