"use client";

import { useState } from "react";
import type { Copy } from "@/content";
import { Icon } from "./Actions";

export function Window({ copy }: { copy: Copy["windows"] }) {
  const [up, setUp] = useState(false);
  return (
    <section data-section="window" className="window" aria-labelledby="blind">
      <div className="wrap windowSpread">
        <div className="windowDrawing" data-up={up}>
          <svg viewBox="0 0 560 410" aria-hidden="true">
            <defs>
              <linearGradient id="pane" x1="0" y1="0" x2=".8" y2="1">
                <stop stopColor="#05679b"/><stop offset=".6" stopColor="#56c9ed"/><stop offset="1" stopColor="#b2eff9"/>
              </linearGradient>
              <linearGradient id="slat" x2="0" y2="1">
                <stop stopColor="#fff"/><stop offset=".4" stopColor="#eefaff"/><stop offset=".95" stopColor="#9dcad7"/>
              </linearGradient>
              <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#0c4666"/></pattern>
              <clipPath id="panel"><rect width="396" height="300" x="83" y="64"/></clipPath>
            </defs>
            <ellipse cx="285" cy="359" rx="260" ry="44" fill="#67d2df" opacity=".35"/>
            <g transform="matrix(1,-.06,0,1,0,18)" stroke="#082e47" strokeWidth="2.2" strokeLinejoin="round">
              <path d="M65 42l23-7h408v328l-398 8-33-6z" fill="#85b9cc"/>
              <path d="M65 42h431l17 10v322l-17-11V52H65z" fill="url(#dots)"/>
              <rect x="65" y="42" width="431" height="321" fill="#fff"/>
              <rect x="83" y="64" width="396" height="288" fill="url(#pane)"/>
              <g clipPath="url(#panel)" stroke="none">
                <path fill="#3085a9" d="M80 355v-60l99-45v46l103-53v49l71-29v64h126v30z"/>
                <path fill="#105473" d="M362 355V201h70v58h48v96z"/>
                {[210,236,262,288,314].map(y => <path key={y} fill="#72cedd" d={`M372 ${y}h48v15h-48z`}/>)}
                <path d="M150 59h80L89 360H9zm98 0h20L127 360h-20zm138 0h94L339 360h-94zm133 0h30L408 360h-30z" fill="white" opacity=".4"/>
              </g>
              <path d="M267 60h22v295h-22z" fill="#fff"/>
              <path d="M289 60l9 7v281l-9 7z" fill="#6f9bb4"/>
              <path d="M274 224v36q4 8 8 0v-36z" fill="#abf448"/>
              <path d="M65 363h449l23 16H30z" fill="white"/>
              <path d="M30 379h507v11H30z" fill="#91c4d5"/>
              <path d="M42 24h454v27H42z" fill="url(#slat)"/>
              <path d="M496 24l18 12v23l-18-8z" fill="#68aac4"/>
              <path d="M489 54v201" strokeDasharray="2 3" strokeWidth="3"/>
              <path d="M484 251h10l5 28h-20z" fill="#abf448"/>
              {Array.from({length: 10}, (_,i) => (
                <g key={i} className="slat" style={{transform:`translateY(${i * (up ? 4 : 21)}px)`}}>
                  <path d="M65 53h405l-10 20H42z" fill="url(#slat)"/>
                  <path d="M51 69h404" stroke="white"/>
                  <path d="M91 50v23m335-23v23" strokeWidth="4"/>
                  <path d="M43 74h416" stroke="#518797"/>
                </g>
              ))}
              <path d="M35 153C-8 41 72 8 178 13M354 400q201 19 188-107" fill="none" stroke="#048dbd" strokeDasharray="100 10 3 10"/>
            </g>
          </svg>
          <button type="button" onClick={() => setUp(!up)}><Icon name="up"/>{up ? copy.lower : copy.raise}</button>
        </div>
        <div className="windowText">
          <h2 id="blind">{copy.blinds.name}</h2>
          <p>{copy.blinds.body}</p>
          <h3>{copy.glazing.name}</h3>
          <p>{copy.glazing.body}</p>
        </div>
      </div>
    </section>
  );
}
