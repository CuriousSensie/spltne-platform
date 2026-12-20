"use client";

import Image from "next/image";
import { useState } from "react";
import glass from "@/assets/site_ciscenje_2.jpg";
import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";
import { Glint } from "./Icons";
import { Title } from "./Title";

function Blinds() {
  return (
    <svg viewBox="0 0 540 420" aria-hidden="true">
      <defs>
        <linearGradient id="slat" x2="0.1" y2="1">
          <stop stopColor="#d2eff4"/><stop offset=".35" stopColor="white"/><stop offset="1" stopColor="#86bfce"/>
        </linearGradient>
      </defs>
      <path fill="#32b6db" d="M0 0h540v420H0z"/>
      <circle fill="#ffda38" cx="380" cy="243" r="112"/>
      <path d="M0 285l84-53 142 90 96-36 145 50 73-19v103H0Z" fill="#137690" />
      <path d="M0 344q173-85 540 26v50H0" fill="#053848"/>
      <path d="M195 0v420M224 0v420" stroke="white" strokeWidth="18"/>
      <g transform="rotate(-12 270 210)">
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i} transform={`translate(-50 ${i*48-96})`}>
            <path d="M0 0h650v38H0z" fill="#005a7b"/>
            <path d="M0 0h650v34H0z" fill="url(#slat)"/>
          </g>
        ))}
        <path d="M149 -70v385M156 -70v385M433 -70v385M440 -70v385" stroke="white" strokeWidth="4"/>
        <rect x="-50" y="307" width="650" height="24" fill="white" />
      </g>
      <path d="M441 0v334m11-334v309" stroke="#053848" fill="none" strokeWidth="4"/>
      <g fill="#ffda38" stroke="#053848" strokeWidth="4">
        <circle cx="441" cy="343" r="10"/><circle cx="452" cy="309" r="10"/>
      </g>
    </svg>
  );
}

function Floor() {
  return (
    <svg viewBox="0 0 540 420" aria-hidden="true">
      <path d="M0 0h540v420H0z" fill="#74cfea"/>
      <g stroke="#329ac0" strokeWidth="3">
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-200 ${i*128-280}l820 295m0 -215L-200 ${i*128+95}`}/>)}
      </g>
      <path d="M0 172Q100 147 267 231T395 420H0Z" fill="#e9fbff" opacity=".8"/>
      <ellipse cx="290" cy="326" rx="150" ry="52" fill="#053848" opacity=".18"/>
      <g fill="#fff" stroke="#053848" strokeWidth="6" strokeLinejoin="round">
        <path d="M330 189 414 -14h30L366 188z"/>
        <path d="M299 212 345 84l57 17-40 132z" fill="#0096c7"/>
        <ellipse cx="370" cy="235" rx="37" ry="55" fill="#053848"/>
        <ellipse cx="371" cy="234" rx="19" ry="36"/>
        <path d="M98 241v45a132 46 0 0 0 264 0v-45" fill="#053848"/>
        <path d="M98 241v22a132 46 0 0 0 264 0v-22"/>
        <ellipse cx="230" cy="240" rx="132" ry="46" fill="#ffda38"/>
        <path d="M161 137v95a69 23 0 0 0 138 0v-95" fill="#0096c7"/>
        <ellipse cx="230" cy="137" rx="69" ry="23"/>
        <path d="M205 199q24 9 59 1m-59-17q24 9 59 1m-59 31q24 9 59 1" fill="none" strokeLinecap="round"/>
        <path d="M58 316q78 55 177 52m-131-4 39 14" fill="none" stroke="white" strokeLinecap="round"/>
      </g>
    </svg>
  );
}

const surfaces = ["glass", "blinds", "floor"] as const;

export function General({ copy }: { copy: Content["renovation"] }) {
  const [selected, setSelected] = useState<typeof surfaces[number]>("glass");
  return (
    <section className="general" id={ANCHORS.general} data-section="deep" aria-labelledby="deep-title">
      <div className="wrap deep">
        <div className="deep-copy">
          <Title id="deep-title" value={copy.title}/>
          <p>{copy.intro}</p>
          <div className="steps" role="group" aria-labelledby="deep-title">
            {surfaces.map((surface) => (
              <button key={surface} type="button" aria-pressed={surface === selected}
                aria-controls="surface" onClick={() => setSelected(surface)}>
                <svg aria-hidden="true" width="28" height="28" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
                  viewBox="0 0 28 28" fill="none" stroke="currentColor">
                  {surface === "glass" && <path d="M3 3h22v22H3zM7 21 21 7m-7 13 6-6M7 14l7-7"/>}
                  {surface === "blinds" && <path d="M2 3h24v4H2zM4 11h16M4 15h16M4 19h16M4 23h16M24 7v13m0 0a2 2 0 1 1-.1 0"/>}
                  {surface === "floor" && <path d="M2 14 14 6l12 8-12 8zM8 10l12 8m-12 0 12-8M2 18l12 8 12-8"/>}
                </svg>
                {copy[surface].name}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 12h16m-7-7 7 7-7 7"/>
                </svg>
              </button>
            ))}
          </div>
        </div>
        <figure id="surface" aria-live="polite" className="surface" aria-atomic="true">
          <div key={selected}>
            {selected === "glass" && <Image src={glass} sizes="(max-width: 840px) 135vw, 910px" alt={copy.alt} fill/>}
            {selected === "blinds" && <Blinds/>}
            {selected === "floor" && <Floor/>}
          </div>
          <figcaption><Glint/>{copy[selected].body}</figcaption>
        </figure>
      </div>
    </section>
  );
}
