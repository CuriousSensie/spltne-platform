// Illustrated keys for the three rooms in the miniature.
const line = {
  "aria-hidden": true, viewBox: "0 0 88 72", width: 88, height: 72, fill: "white",
  stroke: "#053848", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round",
} as const;

export function Office() {
  return (
    <svg {...line}>
      <path d="M7 66h74M13 42v24h7V42m36 0v24h20V42"/>
      <path fill="#ffd93d" d="M56 46h20v16H56zM63 51h6"/>
      <rect x="6" y="36" width="76" height="7" rx="2" />
      <path d="M28 28v8h13v-8"/>
      <rect fill="#79d6f1" x="12" y="5" width="45" height="24" rx="3"/>
      <path d="M12 24h45M17 20l8-9m-2 9 5-5" stroke="white"/>
      <path fill="#0096c7" d="M64 18h6v18h-6z"/>
      <path fill="#ffda38" d="m70 17 6-1 3 19-6 1z"/>
      <path d="M67 30v1m8-1v1"/>
    </svg>
  );
}

export function Stairs() {
  return (
    <svg {...line}>
      <path d="M11 65V22a16 16 0 0 1 32 0v43Z" fill="#8bdef6"/>
      <path d="M11 22h32M27 6v59M15 36l6-8m-5 14 3-4" />
      <path d="M7 66h75M32 66v-9h12v-9h12v-9h12v-9h11v36Z"/>
      <path d="M67 39h12M55 48h24M43 57h36" stroke="#0096c7"/>
      <path d="M31 57V38m12 10V29m12 10V20m12 10V11"/>
      <path d="M25 40 72 4l4 5-47 36Z" fill="#ffda38"/>
    </svg>
  );
}

export function Home() {
  return (
    <svg {...line}>
      <path d="M10 65h68M14 37h59v28H14z"/>
      <path d="M14 40h23v21H14zM37 40h36v21H37z" fill="#93e2f6"/>
      <path d="M37 50h36M31 47v6M50 45h10m-10 10h10"/>
      <rect x="7" y="32" width="73" height="7" rx="2"/>
      <path d="M19 32v-9a6 6 0 0 1 12 0v2m-7 2-5 2M39 4h35v21H39z" />
      <path d="M56 4v21M50 13v5m12-5v5"/>
      <path d="M39 31h35" stroke="#ffda38" strokeWidth="4"/>
    </svg>
  );
}
