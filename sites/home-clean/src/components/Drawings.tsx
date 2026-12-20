const icon = {
  width: 21, height: 21, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.9, strokeLinejoin: "round", strokeLinecap: "round", "aria-hidden": true,
} as const;

export function Handset() {
  return (
    <svg {...icon}>
      <path d="M7 3c2 0 2 2 3 5l-2 2q2 4 6 6l2-2c4 1 5 1 5 3v2q0 2-3 2A17 17 0 0 1 3 6q0-3 2-3Z" />
    </svg>
  );
}

export function Mail() {
  return (
    <svg {...icon}>
      <rect x="2" y="4.5" width="20" height="15" rx="3" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  );
}

export function Fold() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" width="24" height="24">
      <path d="M0 27 30 2 46 46Z" fill="#ff7b00" />
      <path d="M30 2 23 24 46 46Z" fill="#ff5200" />
      <path d="M23 24 0 27 30 2Z" fill="#ffa323" />
    </svg>
  );
}

export function Vacuum() {
  return (
    <svg viewBox="0 0 210 175" aria-hidden="true">
      <defs>
        <linearGradient id="orange">
          <stop stopColor="#ab341f" /><stop offset=".22" stopColor="#fb4624" />
          <stop offset=".6" stopColor="#fd632f" /><stop offset=".98" stopColor="#ae2823" />
        </linearGradient>
        <linearGradient id="metal">
          <stop stopColor="#5b4965" /><stop offset=".3" stopColor="#a598a8" />
          <stop offset=".45" stopColor="#fff" /><stop offset=".7" stopColor="#afadbd" />
          <stop offset="1" stopColor="#564960" />
        </linearGradient>
      </defs>
      <ellipse cx="121" cy="159" rx="81" ry="7" fill="#614c6530" />
      <g fill="#2c2044">
        <rect x="101" y="17" width="46" height="25" rx="8" fill="none" stroke="#2c2044" strokeWidth="7" />
        <circle cx="158" cy="142" r="19" /><circle cx="88" cy="150" r="12" />
        <rect x="67" y="66" width="115" height="77" rx="25" fill="url(#orange)" />
        <path d="M69 69Q67 27 103 27H144Q180 27 180 69Z" />
        <rect x="61" y="59" width="126" height="18" rx="7" />
        <rect x="62" y="134" width="123" height="13" rx="6" />
        <path d="M68 64H179M84 48Q88 34 110 34" stroke="#ffffff40" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="107" cy="92" r="7" fill="#fff" />
        <circle cx="138" cy="92" r="7" fill="#fff" />
        <circle cx="107" cy="94" r="4" /><circle cx="138" cy="94" r="4" />
        <path d="M104 115Q123 134 142 115" fill="none" stroke="#2c2044" strokeWidth="4" strokeLinecap="round" />
        <circle cx="123" cy="105" r="12" />
      </g>
      <path id="hose" d="M123 106C88 102 127 163 83 161C40 160 52 100 53 60S53 17 42 15" fill="none" stroke="#281e3f" strokeWidth="13" />
      <use href="#hose" strokeDasharray="1.5 3" opacity=".22" stroke="white" />
      <rect x="23" y="13" width="10" height="128" rx="5" transform="rotate(11 28 77)" fill="url(#metal)" />
      <path d="M48 16 36 14 33 32M18 129 15 146" strokeWidth="13" stroke="#291e3d" />
      <path d="M5 142h38l8 12H2Z" fill="#463854" />
      <path d="M2 154h49" stroke="#291e3d" strokeWidth="5" />
    </svg>
  );
}

export function Cloth() {
  return (
    <svg viewBox="0 0 210 155" aria-hidden="true">
      <ellipse cx="103" cy="136" rx="87" ry="8" fill="#614c6526" />
      {[
        ["#6e4689", "#b898da"], ["#de4d16", "#ff9c3a"], ["#968ec2", "#d6caf0"],
      ].map(([base, top], i) => (
        <g key={base} transform={"translate(" + (i === 1 ? 10 : 0) + " " + (70 - i * 30) + ")"}>
          <path d="M14 25 69 4 188 14Q197 25 188 40L140 64 15 56Q3 48 14 25" fill={base} />
          <path d="M14 25 69 4 188 14 139 36Z" fill={top} />
          <path d="M139 36Q127 49 140 64L188 40Q197 25 188 14Z" fill="#20173635" />
          <path d="M187 28 143 49 21 40" stroke="#3114356b" strokeWidth="3" fill="none" />
          <path d="M22 25 73 9 180 16 137 32Z M19 51 131 58" fill="none" stroke="#fff8" strokeDasharray="3 2" strokeWidth="1.5" />
          <path d="M15 28Q6 40 15 51" stroke="#ffffff7a" strokeWidth="4" fill="none" />
        </g>
      ))}
    </svg>
  );
}

export function Skyline() {
  return (
    <svg viewBox="0 0 560 200" aria-hidden="true" className="sky">
      <circle cx="413" cy="98" r="55" fill="#ffb16a" />
      <path d="M0 121Q76 86 223 131C350 180 322 71 412 85S487 108 560 74V200H0" fill="#baa8d0" />
      <g fill="#756091">
        <path d="M344 106V71l12-12 15 12 35-3V31l10-12 11 12v35l23-2 11-10 11 9v45Z" />
        <path d="M416 26V3h24l-3 5 3 5h-24" fill="#ff6c00" stroke="#756091" strokeWidth="2" />
        <path d="M245 200C317 137 298 76 403 85S486 126 560 93V200" />
      </g>
      <path d="M413 36h6v9h-6zm-60 38h6v8h-6zm105-6h5v7h-5Z" fill="#ffeab9" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={"translate(" + (250 + i * 42) + " " + (147 - i % 3 * 7) + ")"}>
          <path d="M0 0H40V80H0Z" fill={i % 2 ? "#fcdbbc" : "#fff9ee"} />
          <path d="M-2 0 20-18 42 0" fill={i % 2 ? "#e46a41" : "#d2522d"} />
          <path d="M10 7v10m10-10v10m10-10v10M10 26v10m10-10v10m10-10v10" stroke="#625077" strokeWidth="4" />
        </g>
      ))}
      <path d="M340 44q6-6 12 0 3-8 10-6M311 62q5-6 11-1 3-6 8-5" fill="none" stroke="#625077" strokeWidth="2" />
    </svg>
  );
}

export function Telephone() {
  return (
    <svg viewBox="0 0 450 330" aria-hidden="true" className="rotary">
      <defs>
        <linearGradient id="case" x2=".2" y2="1">
          <stop stopColor="#ba3210" /><stop offset=".28" stopColor="#ff821b" />
          <stop offset=".87" stopColor="#fe5f00" /><stop offset="1" stopColor="#b23518" />
        </linearGradient>
        <linearGradient id="receiver" x2=".06" y2="1">
          <stop stopColor="#ff9234" /><stop offset=".38" stopColor="#ff6504" />
          <stop offset=".95" stopColor="#aa2d14" />
        </linearGradient>
        <linearGradient id="dial" x2=".7" y2=".9">
          <stop stopColor="#97878a" /><stop offset=".44" stopColor="#f1e7dd" /><stop offset="1" stopColor="#897686" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#372445" strokeLinecap="round">
        <path d="M76 98C-7 43 7 135 42 153C114 192 9 207 18 257C22 280 56 294 85 225" strokeWidth="9" />
        <path d="M79 251C90 360 306 253 382 300Q420 323 447 242" strokeWidth="10" />
      </g>
      <ellipse cx="209" cy="265" rx="154" ry="14" fill="#2c204442" />
      <rect x="81" y="237" width="257" height="33" rx="15" fill="#382744" />
      <path d="M124 77h175l46 150q12 39-29 36H101q-43 2-30-36Z" fill="url(#case)" stroke="#cb4415" strokeWidth="2" />
      <path d="M121 108 83 227q-5 17 8 20" fill="none" stroke="#ffbf6c" opacity=".65" strokeWidth="7" strokeLinecap="round" />
      <path d="M109 98V56h20v13h159V56h20v42" fill="#db4d0e" />
      <g transform="translate(210 181) scale(1 .9)">
        <circle r="85" fill="#9f2709" />
        <circle cy="-5" r="79" fill="url(#dial)" stroke="#ffdbb6" strokeWidth="3" />
        {Array.from({ length: 10 }, (_, index) => (
          <g key={index} transform={"rotate(" + (85 - 29 * index) + ")"}>
            <circle cy="-59" r="12" fill="#fff3d5" />
            <circle cy="-61" r="12" fill="#392443" />
          </g>
        ))}
        <circle cy="-5" r="40" fill="#3d3047" />
        <circle cy="-5" r="34" fill="#fff6e3" />
        <circle cy="-5" r="28" fill="none" stroke="#fe6800" strokeWidth="2" />
        <path d="M28 27 71 49l-8 12Z" fill="#3d3047" />
      </g>
      <path d="M60 118Q32 112 47 68C64 15 154 12 210 12S356 15 373 68Q388 112 360 118l-58-8q-17-5-12-43Q210 50 130 67q5 38-12 43Z" fill="url(#receiver)" stroke="#ce491a" strokeWidth="2" />
      <path d="M58 68Q85 16 235 23M266 24Q320 28 345 47" strokeWidth="7" strokeLinecap="round" stroke="#ffd69f" opacity=".72" fill="none" />
      <path d="M47 98 126 89M294 89 373 98" stroke="#a62c0d" strokeWidth="4" />
    </svg>
  );
}
