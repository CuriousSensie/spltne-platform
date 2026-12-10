/**
 * Drawn facade elevation for the "Dvigalo" component, 360 x 540 units: a neighbouring skyline, the building with
 * four floors, the ground floor with shop window and entrance, and the garage as a below-ground strip.
 * Two copies are stacked in the component: the `dirty` one (dusty glass) and the `clean` one (glass with sheen),
 * the clean one clipped below the platform. Purely decorative; meaning is carried by the labels and the panel text.
 */
const COLS = [52, 98, 144, 190, 236] as const;
const FLOORS = [84, 160, 236, 312] as const; // window top y of floors 4..1

function Pane({ x, y, w, h, clean }: { x: number; y: number; w: number; h: number; clean: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={clean ? "url(#glass-c)" : "url(#dust-d)"} stroke="#0b3a29" strokeWidth="2.500" />
      {clean ? (
        <>
          <path d={`M${x + 4} ${y + h - 4} L${x + w * 0.55} ${y + 4} L${x + w * 0.8} ${y + 4} L${x + w * 0.3} ${y + h - 4} Z`} fill="#fff" opacity=".42" />
          <path d={`M${x + w * 0.62} ${y + h - 4} L${x + w - 4} ${y + h * 0.42} L${x + w - 4} ${y + h * 0.62} L${x + w * 0.78} ${y + h - 4} Z`} fill="#fff" opacity=".28" />
        </>
      ) : (
        <g stroke="#62807a" strokeWidth="1.600" opacity=".6">
          <path d={`M${x + w * 0.22} ${y + 3} V${y + h * 0.8}`} />
          <path d={`M${x + w * 0.5} ${y + 3} V${y + h * 0.55}`} />
          <path d={`M${x + w * 0.78} ${y + 3} V${y + h - 3}`} />
        </g>
      )}
    </g>
  );
}

export function Facade({ clean }: { clean: boolean }) {
  const tone = clean ? "c" : "d";
  return (
    <svg viewBox="0 0 360 540" className={clean ? "facade facade--clean" : "facade"} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`glass-${tone}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9bdaf5" />
          <stop offset="1" stopColor="#0094da" />
        </linearGradient>
        <pattern id={`dust-${tone}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#8ea6a0" />
          <circle cx="1.500" cy="1.500" r="1" fill="#abbdb7" />
          <circle cx="4.500" cy="4.500" r=".8" fill="#74908a" />
        </pattern>
        <pattern id={`hatch-${tone}`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={clean ? "#16553d" : "#0a2b1f"} />
          <path d="M0 0H8" stroke={clean ? "#1f6e50" : "#12392b"} strokeWidth="2" />
        </pattern>
        <linearGradient id={`wall-${tone}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#eceee2" />
          <stop offset="1" stopColor="#cdd2c2" />
        </linearGradient>
      </defs>
      {/* neighbouring buildings, for depth */}
      <rect x="0" y="210" width="40" height="260" fill="#0f4a35" />
      <rect x="284" y="150" width="76" height="320" fill="#0f4a35" />
      <g fill="#14573f">
        {[230, 262, 294, 326, 358, 390].map((y) => (
          <rect key={y} x="8" y={y} width="24" height="14" />
        ))}
        {[170, 202, 234, 266, 298].map((y) => (
          <rect key={y} x="332" y={y} width="20" height="14" />
        ))}
      </g>
      {/* the building */}
      <rect x="44" y="52" width="240" height="418" fill={`url(#wall-${tone})`} stroke="#0b3a29" strokeWidth="3" />
      <rect x="38" y="44" width="252" height="16" fill="#0b3a29" />
      <rect x="38" y="44" width="252" height="5" fill="#c2d934" />
      <rect x="196" y="24" width="40" height="20" fill="#0b3a29" />
      <path d="M96 44 V14 M92 24 H100" stroke="#0b3a29" strokeWidth="3" />
      {FLOORS.map((y) => (
        <rect key={y} x="44" y={y + 58} width="240" height="5" fill="#0b3a29" opacity=".22" />
      ))}
      {FLOORS.flatMap((y) => COLS.map((x) => <Pane key={`${x}-${y}`} x={x} y={y} w={36} h={50} clean={clean} />))}
      {/* ground floor: shop window, entrance with canopy, window */}
      <Pane x={52} y={404} w={84} h={54} clean={clean} />
      <Pane x={198} y={404} w={74} h={54} clean={clean} />
      <Pane x={148} y={400} w={38} h={70} clean={clean} />
      <rect x="140" y="388" width="54" height="9" fill="#c2d934" stroke="#0b3a29" strokeWidth="2.500" />
      {/* garage below the ground line */}
      <rect x="0" y="470" width="360" height="70" fill={`url(#hatch-${tone})`} />
      <rect x="0" y="468" width="360" height="5" fill="#0b3a29" />
      <rect x="44" y="486" width="240" height="46" fill={clean ? "#2a7c5a" : "#07241a"} stroke="#0b3a29" strokeWidth="2" />
      <rect x="44" y="522" width="240" height="4" fill={clean ? "#c2d934" : "#3f5a4d"} />
      <path d="M62 526 H112 M150 526 H200 M238 526 H270" stroke={clean ? "#fff" : "#5d7a6c"} strokeWidth="3" strokeDasharray="14 10" opacity=".7" />
      {/* lift: chassis and mast; the platform is an HTML element that slides along the mast */}
      <rect x="318" y="70" width="12" height="400" fill="#0b3a29" />
      <g stroke="#c2d934" strokeWidth="2">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M318 ${96 + i * 32} H330`} />
        ))}
      </g>
      <rect x="296" y="440" width="58" height="30" fill="#c2d934" stroke="#0b3a29" strokeWidth="3" />
      <circle cx="308" cy="472" r="9" fill="#0b3a29" />
      <circle cx="342" cy="472" r="9" fill="#0b3a29" />
    </svg>
  );
}
