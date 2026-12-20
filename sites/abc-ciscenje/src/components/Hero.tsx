"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import rope from "@/assets/rope.jpg";
import corridor from "@/assets/corridor.jpg";
import hall from "@/assets/hall.jpg";
import type { WebsiteContent } from "@/content";
import { Call, Clip, Mail } from "./Icons";

type Props = Pick<WebsiteContent, "descent" | "identity">;

export function Hero({ descent: copy, identity }: Props) {
  const stops = [copy.glass, copy.interior, copy.floors];
  const [scene, setScene] = useState({ index: 0, down: true });
  const [travel, setTravel] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const current = stops[scene.index] ?? copy.glass;
  const last = stops.length - 1;

  function choose(index: number) {
    setScene(old => index === old.index ? old : { index, down: index > old.index });
  }
  function key(event: KeyboardEvent) {
    const positions: Record<string, number> = {
      ArrowDown: scene.index + 1, ArrowUp: scene.index - 1, Home: 0, End: last,
    };
    const next = positions[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(Math.min(last, Math.max(0, next)));
  }
  function drag(event: PointerEvent<HTMLDivElement>) {
    const rect = rail.current?.getBoundingClientRect();
    if (!rect || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const position = Math.min(1, Math.max(0, (event.clientY - rect.top - offset.current) / rect.height));
    setTravel(position);
    choose(Math.round(position * last));
  }

  return (
    <section className="stage" data-section="vrv" aria-labelledby="title">
      <div className="scene" data-index={scene.index} data-down={scene.down}>
        {[rope, corridor, hall].map((photo, i) => (
          <div className="exposure" key={photo.src} aria-hidden={i !== scene.index}>
            <Image src={photo} alt={stops[i]?.alt ?? ""} fill sizes="(max-width: 860px) 100vw, 83vw" preload={i === 0}/>
          </div>
        ))}
      </div>
      <div className="wrap opening">
        <div className="pitch">
          <h1 id="title">{copy.title}</h1>
          <p>{copy.intro}</p>
          <div className="actions">
            <Call details={identity} />
            <Mail details={identity} topic={current.name} label={identity.write} />
          </div>
        </div>
        <div className="rig" role="group" aria-label={copy.label}>
          <div className="rail" ref={rail}>
            {stops.map(({ name }, i) => (
              <button key={name} type="button" style={{top: i / last * 100 + "%"}}
                onClick={() => choose(i)} aria-pressed={scene.index === i}>
                {name}
              </button>
            ))}
            <div className="grip" role="slider" tabIndex={0} aria-orientation="vertical"
              aria-label={copy.hint} aria-valuemin={1} aria-valuemax={last + 1}
              aria-valuenow={scene.index + 1} aria-valuetext={current.name}
              data-dragging={travel !== null}
              style={{top: (travel ?? scene.index / last) * 100 + "%"}}
              onPointerDown={event => {
                event.currentTarget.setPointerCapture(event.pointerId);
                const rect = event.currentTarget.getBoundingClientRect();
                offset.current = event.clientY - rect.top - rect.height / 2;
                setTravel(scene.index / last);
              }}
              onPointerMove={drag} onLostPointerCapture={() => setTravel(null)} onKeyDown={key}>
              <Clip />
            </div>
          </div>
          <p className="instruction">{copy.hint}</p>
        </div>
        <div className="caption" aria-live="polite">
          <svg aria-hidden="true" viewBox="0 0 90 69" fill="none" stroke="var(--yellow)" strokeWidth="6">
            <path d="M5 0v12q0 45 45 45h33m-10-10 10 10-10 10"/>
          </svg>
          <p key={current.name}>{current.description}</p>
        </div>
      </div>
    </section>
  );
}
