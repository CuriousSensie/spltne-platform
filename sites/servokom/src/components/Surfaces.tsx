import type { Copy } from "@/content";

const finishes = ["stone", "timber", "textile"] as const;
type Finish = typeof finishes[number];

function Texture({ finish }: { finish: Finish }) {
  if (finish === "timber") return (
    <pattern id="timber" width="180" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(-34)">
      {["#d59a63", "#fac281", "#bc844f"].map((color, i) => (
        <g key={color} transform={`translate(0 ${i*20})`}>
          <rect width="180" height="20" fill={color}/>
          <path d="M0 1h180M0 19h180M0 8q14 7 43 1t73-2 64 1M0 5q14 6 43 0t73-1 64 1m-180 9q37 3 60 0t85 0l35 1" stroke="#764025" strokeOpacity=".6" fill="none"/>
          <path d={`M${i*50+30} 0v20`} stroke="#663212" strokeWidth="2"/>
          <path d="M1 17h179" stroke="#fff0ac" opacity=".7"/>
        </g>
      ))}
    </pattern>
  );
  if (finish === "stone") return (
    <pattern id="stone" width="118" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
      <rect width="118" height="96" fill="#cfdbda"/>
      <path d="M9 8l13 8-11 6-6-6zm64 6 22 5-3 13-24 8-5-11zM37 43l9 5-3 7-13-2zM2 63l31 4-9 21H7zm64 18 8-15 7 17z" fill="#3e6678"/>
      <path d="M40 11l13-8 6 17-11 8zM6 36l18-4-3 21H6zm44 15 14-5 8 7-7 10-15 8zm42 25 13-6 8 20-17-2z" fill="#fbffff"/>
      <path d="M41 74l10 7-5 9-13-5zm34-27 17-6 10 19-19 3zM98 3l15 3-5 17z" fill="#879da1"/>
      <path d="M34 21l7 15-10-4zm70 10 11-3v15zm-48 44 5 3-7 8zM0 55h9v3z" fill="#c57855"/>
    </pattern>
  );
  return (
    <pattern id="textile" width="28" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
      <rect width="28" height="24" fill="#072b48"/>
      {[0,14].map(i => (
        <g key={i} transform={`translate(${i} ${i===0?0:-10})`} fill="none" strokeLinecap="round">
          {[0,24].map(y => <g key={y} transform={`translate(0 ${y})`}>
            <path d="M3 4q8 4 6 16" stroke="#11658b" strokeWidth="9"/>
            <path d="M3 3q9 2 6 14M3 6q5 3 3 11" stroke="#59c9da" strokeWidth="2"/>
            <path d="M3 2l5 3" stroke="#e2fdf8"/>
          </g>)}
        </g>
      ))}
    </pattern>
  );
}

export function Surfaces({ copy }: { copy: Copy["treatments"] }) {
  return (
    <section className="surfaces" data-section="treatments" aria-labelledby="finish">
      <div className="wrap">
        <h2 id="finish">{copy.title}</h2>
        <div className="samples">
          {finishes.map(key => (
            <article key={key}>
              <svg viewBox="0 0 250 190" aria-hidden="true">
                <defs><Texture finish={key}/></defs>
                <g transform="translate(125 93)">
                  <circle cy="7" r="74" fill="#143951"/>
                  <circle r="74" fill={`url(#${key})`} stroke="#0e4464" strokeWidth="2"/>
                  <circle r="83" fill="none" stroke="#0782a3" strokeDasharray="90 10 6 9"/>
                  <circle r="89" fill="none" stroke="#0b4f73" strokeWidth="6" strokeDasharray="2 8"/>
                  <path d="M-112 0h32M80 0h32" stroke="#0c4465" strokeWidth="3"/>
                  <path d="M-61-29A68 68 0 0 1 0-68" stroke="#fff" opacity=".75" strokeWidth="5" fill="none" strokeLinecap="round"/>
                </g>
              </svg>
              <div><h3>{copy[key].name}</h3><p>{copy[key].body}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
