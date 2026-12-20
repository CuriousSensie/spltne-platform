import type { Copy } from "@/content";

function HallDrawing() {
  return (
    <svg viewBox="0 0 1140 338" aria-hidden="true">
      <defs>
        <pattern id="siding" patternUnits="userSpaceOnUse" width="12" height="12">
          <rect width="12" height="12" fill="#164563"/>
          <path d="M1 0v12" stroke="#376480" strokeWidth="2"/>
        </pattern>
        <pattern id="safety" patternUnits="userSpaceOnUse" width="24" height="10">
          <rect width="24" height="10" fill="#03253b"/><path d="M1 10L11 0h10L11 10z" fill="#b8f556"/>
        </pattern>
        <linearGradient id="beam" x2="0" y2="1">
          <stop stopColor="#cefbff" stopOpacity=".55"/><stop offset="1" stopColor="#83cdff" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="steel" x2="0" y2="1">
          <stop stopColor="#6593ae"/><stop offset=".25" stopColor="white"/><stop offset="1" stopColor="#71a9c3"/>
        </linearGradient>
        <pattern id="factoryGlass" width="68" height="50" patternUnits="userSpaceOnUse">
          <rect width="65" height="46" fill="#57bfdd"/><path fill="#ecffff" opacity=".5" d="M46 0h16L28 46H12z"/>
        </pattern>
        <pattern id="rollers" width="29" height="30" patternUnits="userSpaceOnUse">
          <rect width="29" height="30" fill="#7795a3"/>
          <circle cx="14" cy="15" r="12" fill="url(#steel)" stroke="#06253b" strokeWidth="2"/>
          <circle cx="14" cy="15" r="4" fill="#123448"/>
        </pattern>
      </defs>
      <g stroke="#031b31" strokeWidth="3" strokeLinejoin="round">
        <path d="M45 276V99L387 14v85l342-85v85l342-85v262z" fill="url(#siding)"/>
        {[45,387,729].map(x => (
          <g key={x} transform={`translate(${x},0)`}>
            <path d="M-7 101l354-90v12L-7 113z" fill="#c1f2ff"/>
            <path d="M242 60l74-19v33h-74z" fill="#86dffc"/>
            <path d="M13 276V113h312v163" fill="#0d3854"/>
            <path d="M38 265V139h245v126z" fill="url(#factoryGlass)"/>
            <path d="M13 254h312v22H13z" fill="url(#siding)"/>
            <path d="M98 102v46h13v-46z" fill="url(#steel)"/>
            <path d="M77 155h55l55 120H22z" fill="url(#beam)" stroke="none"/>
            <path d="M78 155l17-19h18l19 19z" fill="#abf448"/>
            <path d="M80 157h49" stroke="white"/>
          </g>
        ))}
        <path d="M34 88h1060v19H34z" fill="url(#steel)"/>
        {Array.from({length:35},(_,i) => <circle key={i} cx={50+i*30} cy="98" r="2" fill="#c1f2ff"/>)}
        <path d="M45 276h1026l64 53H6z" fill="#4f9cb7"/>
        <path d="M11 321h1114v11H6z" fill="url(#safety)"/>
        <path d="M175 276l-25 45m180-45-19 45m176-45-8 45m180-45 8 45m180-45 19 45m169-45 25 45M29 297h1063" stroke="#24647e" strokeWidth="2"/>
        <path d="M74 286V197q0-17 17-17h201v20H99v86z" fill="url(#steel)"/>
        <path d="M70 227h33v10H70zM174 177h12v26h-12z" fill="white"/>
        <rect x="264" y="161" width="145" height="132" rx="5" fill="#2ab5df"/>
        <path d="M273 169h92v98h-92z" fill="url(#siding)"/>
        <path d="M276 180h86m-86 14h86m-86 14h86m-86 14h86m-86 14h86m-86 14h86" stroke="#9bced9" strokeWidth="5"/>
        <path d="M373 173h26v32h-26z" fill="#c7ebfa"/>
        <circle cx="386" cy="221" r="7" fill="#abf448"/>
        {[450,590,734,875].map(x => <rect key={x} x={x} y="244" width="15" height="55" fill="url(#steel)"/>)}
        {[434,518,768].map(x => <g key={x}>
          <rect x={x} y="190" width="69" height="48" fill="#d4eaf0"/>
          <path d={`M${x+26} 190v21h15v-21`} fill="#62c1dd"/>
        </g>)}
        <rect x="396" y="237" width="529" height="36" rx="12" fill="url(#rollers)"/>
        <rect x="619" y="129" width="103" height="167" rx="4" fill="#95d9f2"/>
        <rect x="630" y="143" width="81" height="77" fill="#153b56"/>
        <path d="M636 200l31-52h17l-40 65zm22 13 39-65h8l-37 65z" fill="#57cada" stroke="none"/>
        <path d="M620 229h102v10H620z" fill="url(#safety)"/>
        <path d="M640 246v37h61v-37z" fill="url(#siding)"/>
        <path d="M640 127v-16h14v16" fill="#abf448"/>
      </g>
      <path d="M150 146L206 72H242M703 161L661 103H624M964 302L995 250H1026" fill="none" stroke="white" strokeWidth="3"/>
    </svg>
  );
}

export function Hall({ copy }: { copy: Copy["factory"] }) {
  const zones = [copy.ceiling, copy.machinery, copy.floors];
  return (
    <section data-section="factory" className="factory" aria-labelledby="hall">
      <div className="wrap">
        <h2 id="hall">{copy.title}</h2>
        <div className="factoryDrawing">
          <HallDrawing/>
          {zones.map(zone => <span className="marker" key={zone.marker} aria-hidden="true">{zone.marker}</span>)}
        </div>
        <div className="legend">
          {zones.map(zone => <div key={zone.marker}>
            <h3><span className="marker">{zone.marker}</span>{zone.work.name}</h3>
            <p>{zone.work.body}</p>
          </div>)}
        </div>
      </div>
    </section>
  );
}
