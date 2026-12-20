"use client";

import Image from "next/image";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import type { Copy } from "@/content";
import polisher from "@/assets/stroj.webp";

const phases = ["strip", "rinse", "protect", "polish"] as const;
type Phase = typeof phases[number];

function Film({ upper = false }: { upper?: boolean }) {
  return (
    <g className={upper ? "film upper" : "film"}>
      <path d="M50 363v7l291 114 294-114v-7L341 476z" fill="url(#edge)" stroke="#8cecff" strokeWidth="1.5"/>
      <use href="#plane" fill="url(#ice)" stroke="#d8faff" strokeWidth="2"/>
      <g clipPath="url(#cut)">
        <path fill="#fff" opacity=".25" d="M175 250h80l-97 210H78zm99 0h16l-97 210h-16zm215 0h60l-97 210h-60zm85 0h15l-97 210h-15z"/>
        <ellipse cx="339" cy="358" rx="228" ry="80" fill="none" stroke="#fff" strokeDasharray="116 10 26 31" opacity=".55" strokeWidth="2"/>
        {upper && <path className="glint" d="M-100 250h100l-95 250h-100z" fill="#fff" opacity=".75"/>}
      </g>
      <path d="M50 363l291 114 294-114" stroke="#fff" fill="none" strokeWidth="3"/>
    </g>
  );
}

function Layers() {
  return (
    <svg viewBox="0 0 680 540" aria-hidden="true">
      <defs>
        <linearGradient id="ice" x2="1" y2=".35">
          <stop stopColor="#baf7ff"/><stop offset=".28" stopColor="#26cafa" stopOpacity=".5"/>
          <stop offset=".6" stopColor="#0e6da0" stopOpacity=".8"/><stop offset=".88" stopColor="#61efff" stopOpacity=".65"/><stop offset="1" stopColor="#e3ffff"/>
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#e8ffff"/><stop offset=".48" stopColor="#13c5ff"/><stop offset=".5" stopColor="white"/><stop offset=".53" stopColor="#0688c8"/><stop offset=".96" stopColor="#52ceff"/><stop offset="1" stopColor="white"/>
        </linearGradient>
        <pattern id="linoleum" width="134" height="49" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <rect width="134" height="49" fill="#d8cdb5"/>
          <path fill="#b8aa91" d="M3 9q33-14 60-4t58 3Q85 18 63 9T3 9M38 38q20-16 46-9t45-2q-8 11-39 7t-52 4M2 22q13-7 38 1t31-1q-5 11-32 4T2 22"/>
          <path fill="#fff7df" d="M0 13q23 4 40 0t35 1Q51 12 38 16T0 13M10 42q22-10 44-3t46 3q-21 9-44 1t-46-1M69 20q8-7 29-3t36-3q-8 10-34 6t-31 0"/>
          <path fill="none" stroke="#938d81" strokeWidth=".9" d="M13 11Q31 1 61 10M77 24q8-5 29 0t28-2M0 31q9-5 25-1t26-1M55 37q12-7 27-2t43 5M7 47l20-5"/>
          <path fill="none" stroke="#fffae8" strokeWidth="1.2" d="M15 6l31-5M50 20Q66 18 82 9T128 6M2 26l18-3M20 37q19-6 32-4t37-8M92 37l35-6"/>
        </pattern>
        <pattern id="hatch" patternUnits="userSpaceOnUse" width="5" height="5"><path stroke="#082337" strokeWidth="2" d="M0 5L5 0"/></pattern>
        <path id="plane" d="M50 363l290-85 295 85-294 114z"/>
        <clipPath id="cut"><use href="#plane"/></clipPath>
        <radialGradient id="bead" cx=".26" cy=".25" r=".8">
          <stop stopColor="white"/><stop offset=".34" stopColor="#6ce1ff"/><stop offset=".8" stopColor="#088ebb"/><stop offset="1" stopColor="#94f5ff"/>
        </radialGradient>
      </defs>
      <g fill="none" stroke="#8ee8fb" opacity=".4">
        <ellipse cx="340" cy="397" rx="335" ry="137" strokeDasharray="200 12 6 12"/>
        <ellipse cx="340" cy="395" rx="324" ry="126"/>
        <path d="M50 252v155M635 252v155M341 365v163" strokeDasharray="4 6"/>
      </g>
      <path d="M50 363v32l291 114 294-114v-32z" fill="#92acb4" stroke="#d2edf3"/>
      <path d="M341 477v32l294-114v-32z" fill="#355368"/>
      <path d="M50 363v25l291 114 294-114v-25z" fill="url(#hatch)"/>
      <use href="#plane" fill="url(#linoleum)" stroke="white" strokeWidth="2"/>
      <g className="scuffs" clipPath="url(#cut)">
        <path d="M40 260h500c-180 36-357 124-200 230H40z" fill="#6c594b" opacity=".77"/>
        <path d="M165 380l125-50m-70 12 90-38m-65 95 91-14m-156-29 25-12" stroke="#d4c3aa" strokeWidth="3"/>
      </g>
      <g className="water">
        <path d="M344 31C335 95 256 144 256 203a87 87 0 0 0 174 0C430 144 350 95 344 31Z" fill="url(#bead)" stroke="#bdfdff" strokeWidth="4"/>
        <path d="M325 120q-80 100-15 138M337 104l5-11" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round"/>
        <path d="M249 164Q210 77 190 115T249 164ZM445 205q69-74 83-36t-83 36Z" fill="url(#bead)" stroke="white" strokeWidth="2"/>
        <use href="#plane" fill="url(#ice)"/>
        {[1, 2, 3].map(i => <ellipse key={i} cx="330" cy="380" rx={46*i} ry={13*i} fill="none" stroke="white" strokeWidth="3"/>)}
        {[[300, 321, 20],[345,274,12],[385,350,16],[401,307,7]].map(([x,y,r]) => <circle key={x} cx={x} cy={y} r={r} fill="url(#bead)" stroke="#fff"/>)}
      </g>
      <Film/><Film upper/>
      <g className="pad">
        <ellipse cx="336" cy="358" rx="122" ry="40" fill="#02253f" opacity=".8"/>
        {[0,1,2].map(i => <ellipse key={i} cx="336" cy="358" rx={128+i*11} ry={44+i*5} stroke={i===1?"white":"#bcff55"} strokeWidth="2" fill="none" strokeDasharray="192 28 20 10"/>)}
      </g>
    </svg>
  );
}

export function Coating({ copy, children }: { copy: Copy["coating"]; children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("protect");

  function move(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const offset = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!offset) return;
    e.preventDefault();
    const index = (i + offset + phases.length) % phases.length;
    setPhase(phases[index] ?? "protect");
    e.currentTarget.parentElement?.querySelectorAll("button")[index]?.focus();
  }

  return (
    <section data-section="floor" className="opening" aria-labelledby="intro">
      <div className="wrap spread">
        {children}
        <figure className="cutaway" data-phase={phase}>
          <Layers/>
          <Image className="machine" src={polisher} alt={copy.alt} preload sizes="(max-width: 760px) 44vw, 320px" />
          <svg className="leaders" viewBox="0 0 680 540" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
            <g className="toTool">
              <path d="M40 140H185L268 223"/>
              <circle cx="268" cy="223" r="7"/>
            </g>
            <g className="toCoat">
              <path d="M655 160H539L478 221"/>
              <circle cx="478" cy="221" r="7"/>
            </g>
            <path d="M655 496H555L490 431"/>
            <circle cx="490" cy="431" r="7"/>
          </svg>
          <figcaption>
            {phase !== "strip" && phase !== "rinse" && <span className="callout tool">{copy.polish.name}</span>}
            {phase !== "strip" && phase !== "rinse" && <span className="callout coat">{copy.layers}</span>}
            <span className="callout base">{copy.floor}</span>
          </figcaption>
        </figure>
        <div className="operations">
          <div>
            <h2>{copy.title}</h2>
            <p aria-live="polite">{copy[phase].body}</p>
          </div>
          <div className="switches" role="group" aria-label={copy.title}>
            {phases.map((key, i) => (
              <button type="button" key={key} aria-pressed={phase === key} onClick={() => setPhase(key)} onKeyDown={(e) => move(e, i)}>
                <span>{i+1}</span>{copy[key].name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
