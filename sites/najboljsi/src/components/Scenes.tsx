/**
 * Drawn illustrations (no letters inside, so no text to put in content.ts). They stand in where NČS has no
 * real photo (solar panels, facade at height) and are always labelled as illustrations on the page.
 */

const INK = "#0B2830";
const TEAL = "#5A9FAB";
const DEEP = "#2C6B78";
const MIST = "#DCEBED";
const FOAM = "#F2F8F8";
const PANEL = "#1B4F5E";
const ORANGE = "#F28A24";
const SUN = "#E9B90C";

const sparklePath = "M0-9C.7-3.500 3.500-.7 9 0 3.500.7.7 3.500 0 9-.7 3.500-3.500.7-9 0-3.500-.7-.7-3.500 0-9z";

function Spark({ x, y, s = 1, fill = "#fff" }: { x: number; y: number; s?: number; fill?: string }) {
  return <path d={sparklePath} transform={`translate(${x} ${y}) scale(${s})`} fill={fill} />;
}

type Zone = 0 | 1 | 2 | 3 | 4;

/** The building cross-section. `active` highlights one zone; zones are 0 roof, 1 facade, 2 interior, 3 hall, 4 paving. */
export function Building({ active }: { active: Zone }) {
  const hl = (z: Zone): { className: string } => ({ className: z === active ? "zone zone--on" : "zone" });
  const winCols = [190, 238, 286, 334];
  const winRows = [134, 180, 226];
  return (
    <svg className="ex__svg" viewBox="0 0 470 560" role="img" aria-hidden="true" focusable="false">
      {/* ground and paving (zone 4) */}
      <rect x="150" y="490" width="320" height="54" fill="#fff" stroke={INK} strokeWidth="2" />
      {[505, 520].map((y) => (
        <line key={y} x1="150" y1={y} x2="470" y2={y} stroke={TEAL} strokeWidth="1.500" />
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i}>
          <line x1={166 + i * 24} y1="490" x2={166 + i * 24} y2="505" stroke={TEAL} strokeWidth="1.500" />
          <line x1={154 + i * 24} y1="505" x2={154 + i * 24} y2="520" stroke={TEAL} strokeWidth="1.500" />
          <line x1={166 + i * 24} y1="520" x2={166 + i * 24} y2="544" stroke={TEAL} strokeWidth="1.500" />
        </g>
      ))}
      <ellipse cx="292" cy="512" rx="30" ry="9" fill={MIST} stroke={INK} strokeWidth="2" />
      <ellipse cx="292" cy="510" rx="20" ry="5" fill={DEEP} opacity="0.5" />
      <rect {...hl(4)} x="150" y="490" width="320" height="54" rx="3" />

      {/* building shell */}
      <rect x="170" y="118" width="220" height="372" fill="#fff" stroke={INK} strokeWidth="2.500" />

      {/* zone 1: roof and panels */}
      <rect x="160" y="108" width="240" height="12" rx="2" fill={INK} />
      {[0, 1, 2, 3].map((i) => {
        const x = 182 + i * 52;
        return (
          <g key={i}>
            <polygon points={`${x},106 ${x + 42},106 ${x + 52},70 ${x + 10},70`} fill={PANEL} stroke={INK} strokeWidth="1.500" />
            <line x1={x + 21} y1="106" x2={x + 31} y2="70" stroke="#6FB2BF" strokeWidth="1" />
            <line x1={x + 5} y1="88" x2={x + 47} y2="88" stroke="#6FB2BF" strokeWidth="1" />
          </g>
        );
      })}
      <Spark x={228} y={80} s={0.9} />
      <Spark x={332} y={92} s={0.7} />
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none">
        <line x1="340" y1="30" x2="370" y2="30" />
        <line x1="355" y1="30" x2="355" y2="38" />
        <line x1="344" y1="24" x2="366" y2="24" />
      </g>
      <polygon points="355,40 322,70 388,70" fill={TEAL} opacity="0.22" />
      <rect {...hl(0)} x="160" y="22" width="240" height="98" rx="3" />

      {/* zone 2: facade, windows, lift platform */}
      {winRows.map((y) =>
        winCols.map((x) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="40" height="34" rx="2" fill={MIST} stroke={INK} strokeWidth="1.500" />
            <line x1={x + 8} y1={y + 30} x2={x + 22} y2={y + 6} stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </g>
        )),
      )}
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M444 474V204L402 196" />
      </g>
      <rect x="392" y="186" width="34" height="26" rx="3" fill="#fff" stroke={INK} strokeWidth="2.500" />
      <circle cx="404" cy="176" r="5" fill={INK} />
      <path d="M404 181v14M404 186l-12-6" stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" />
      <rect x="426" y="474" width="46" height="14" rx="3" fill={INK} />
      <circle cx="436" cy="490" r="6" fill="#fff" stroke={INK} strokeWidth="2.500" />
      <circle cx="462" cy="490" r="6" fill="#fff" stroke={INK} strokeWidth="2.500" />
      <rect {...hl(1)} x="170" y="120" width="300" height="152" rx="3" />

      {/* zone 3: interior (office, nursery, hotel), floor scrubber on a wooden floor */}
      <line x1="170" y1="272" x2="390" y2="272" stroke={INK} strokeWidth="2" />
      <rect x="186" y="296" width="52" height="30" rx="2" fill={FOAM} stroke={INK} strokeWidth="1.500" />
      <line x1="196" y1="326" x2="196" y2="372" stroke={INK} strokeWidth="2" />
      <line x1="228" y1="326" x2="228" y2="372" stroke={INK} strokeWidth="2" />
      <rect x="330" y="290" width="42" height="82" rx="2" fill={FOAM} stroke={INK} strokeWidth="1.500" />
      <circle cx="364" cy="332" r="2.500" fill={INK} />
      <path d="M262 372l20-48" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="258" cy="371" rx="22" ry="6" fill={DEEP} stroke={INK} strokeWidth="1.500" />
      <rect x="276" y="318" width="14" height="10" rx="2" fill={ORANGE} stroke={INK} strokeWidth="1.500" />
      <line x1="170" y1="376" x2="390" y2="376" stroke={INK} strokeWidth="2" />
      {[188, 216, 244, 272, 300, 328, 356].map((x) => (
        <line key={x} x1={x} y1="376" x2={x} y2="384" stroke={TEAL} strokeWidth="1.500" />
      ))}
      <rect {...hl(2)} x="170" y="272" width="220" height="112" rx="3" />

      {/* zone 4: industrial hall, racks, floor markings, a scrubber */}
      <line x1="170" y1="384" x2="390" y2="384" stroke={INK} strokeWidth="2" />
      {[186, 226].map((x) => (
        <g key={x} stroke={INK} strokeWidth="2" fill="none">
          <line x1={x} y1="398" x2={x} y2="470" />
          <line x1={x + 28} y1="398" x2={x + 28} y2="470" />
          <line x1={x} y1="420" x2={x + 28} y2="420" />
          <line x1={x} y1="444" x2={x + 28} y2="444" />
          <rect x={x + 4} y="408" width="8" height="12" fill={MIST} />
          <rect x={x + 14} y="432" width="10" height="12" fill={MIST} />
        </g>
      ))}
      <line x1="170" y1="474" x2="390" y2="474" stroke={INK} strokeWidth="2" />
      <line x1="176" y1="482" x2="384" y2="482" stroke={SUN} strokeWidth="5" strokeDasharray="22 12" />
      <ellipse cx="330" cy="466" rx="20" ry="5" fill={ORANGE} stroke={INK} strokeWidth="1.500" />
      <path d="M338 462l14-36" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Spark x={364} y={448} s={0.8} fill={TEAL} />
      <rect {...hl(3)} x="170" y="384" width="220" height="106" rx="3" />
    </svg>
  );
}

/** Stop 1: solar panels on a roof, a drone checking them; the left columns are dusty, the right ones clean. */
export function SceneSolar() {
  const left = (y: number) => 80 - (50 * (y - 120)) / 210;
  const right = (y: number) => 440 + (50 * (y - 120)) / 210;
  const bands: [number, number][] = [[136, 184], [196, 252], [264, 322]];
  const cols = 6;
  return (
    <svg className="scene" viewBox="0 0 520 340" role="img" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9E1E5" />
          <stop offset="1" stopColor={FOAM} />
        </linearGradient>
      </defs>
      <rect width="520" height="340" fill="url(#sky1)" />
      <circle cx="450" cy="56" r="22" fill="#FFF1C9" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1={450 + 30 * Math.cos((a * Math.PI) / 180)} y1={56 + 30 * Math.sin((a * Math.PI) / 180)} x2={450 + 40 * Math.cos((a * Math.PI) / 180)} y2={56 + 40 * Math.sin((a * Math.PI) / 180)} stroke="#F2C94C" strokeWidth="3" strokeLinecap="round" />
      ))}
      <polygon points="30,340 490,340 440,120 80,120" fill="#A9BDC1" stroke={INK} strokeWidth="2.500" />
      {bands.map(([y0, y1], r) =>
        Array.from({ length: cols }, (_, c) => {
          const u0 = c / cols + 0.008;
          const u1 = (c + 1) / cols - 0.008;
          const x = (y: number, u: number): number => left(y) + u * (right(y) - left(y));
          const pts = `${x(y0, u0)},${y0} ${x(y0, u1)},${y0} ${x(y1, u1)},${y1} ${x(y1, u0)},${y1}`;
          const dusty = c < 2;
          return (
            <g key={`${r}-${c}`}>
              <polygon points={pts} fill={dusty ? "#3E6572" : PANEL} stroke={INK} strokeWidth="1.500" />
              <line x1={x(y0, (u0 + u1) / 2)} y1={y0} x2={x(y1, (u0 + u1) / 2)} y2={y1} stroke={dusty ? "#5C8490" : "#6FB2BF"} strokeWidth="1" />
              <line x1={x((y0 + y1) / 2, u0)} y1={(y0 + y1) / 2} x2={x((y0 + y1) / 2, u1)} y2={(y0 + y1) / 2} stroke={dusty ? "#5C8490" : "#6FB2BF"} strokeWidth="1" />
              {dusty ? <polygon points={pts} fill="#C9B99A" opacity="0.38" /> : null}
            </g>
          );
        }),
      )}
      <Spark x={330} y={176} s={1.5} />
      <Spark x={410} y={246} s={1.1} />
      <Spark x={372} y={300} s={0.9} />
      <polygon points="250,92 188,196 312,196" fill={TEAL} opacity="0.2" stroke={TEAL} strokeWidth="2" strokeDasharray="6 6" />
      <g stroke={INK} strokeWidth="3" strokeLinecap="round">
        <line x1="226" y1="74" x2="274" y2="74" />
        <line x1="232" y1="66" x2="256" y2="66" />
        <line x1="244" y1="66" x2="244" y2="74" />
      </g>
      <rect x="236" y="74" width="28" height="14" rx="6" fill={INK} />
      <circle cx="250" cy="82" r="3" fill={ORANGE} />
    </svg>
  );
}

/** Stop 2: facade with a lift platform; windows at the top are cleaned and shine, the ones below are dull. */
export function SceneFacade() {
  const cols = [28, 112, 196, 280];
  const rows = [26, 112, 198];
  return (
    <svg className="scene" viewBox="0 0 520 340" role="img" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="glass1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B7D9DF" />
          <stop offset="1" stopColor="#E6F2F4" />
        </linearGradient>
      </defs>
      <rect width="520" height="340" fill={FOAM} />
      <rect x="0" y="0" width="360" height="340" fill="#E4ECEE" />
      <line x1="360" y1="0" x2="360" y2="340" stroke={INK} strokeWidth="2.500" />
      {rows.map((y, r) =>
        cols.map((x) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="66" height="68" rx="3" fill={r === 2 ? "#9BB3B8" : "url(#glass1)"} stroke={INK} strokeWidth="2" />
            {r < 2 ? <line x1={x + 12} y1={y + 56} x2={x + 36} y2={y + 12} stroke="#fff" strokeWidth="5" strokeLinecap="round" /> : null}
            <line x1={x + 33} y1={y} x2={x + 33} y2={y + 68} stroke={INK} strokeWidth="1.500" />
          </g>
        )),
      )}
      <Spark x={92} y={48} s={1.4} fill={TEAL} />
      <Spark x={260} y={140} s={1.1} fill={TEAL} />
      <Spark x={176} y={150} s={0.8} fill={TEAL} />
      <g stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M456 332L456 232L392 150" />
      </g>
      <rect x="404" y="302" width="88" height="30" rx="5" fill={INK} />
      <circle cx="424" cy="334" r="8" fill="#fff" stroke={INK} strokeWidth="3" />
      <circle cx="476" cy="334" r="8" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="360" y="108" width="62" height="48" rx="4" fill="#fff" stroke={INK} strokeWidth="3" />
      <circle cx="384" cy="86" r="9" fill={INK} />
      <path d="M384 95v22M384 104l-26-18" stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M358 86L286 28" stroke={DEEP} strokeWidth="3" strokeLinecap="round" />
      <rect x="276" y="18" width="22" height="9" rx="3" fill={ORANGE} transform="rotate(38 287 22)" />
    </svg>
  );
}
