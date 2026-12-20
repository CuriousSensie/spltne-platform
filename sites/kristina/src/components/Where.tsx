import { ANCHORS } from "@/lib/site";
import type { Content } from "@/lib/types";
import { Title } from "./Title";

function Row({ x, y, count }: { x: number; y: number; count: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${i * 64} ${(i * 11) % 26})`}>
          <path d="M0 0h64v100H0Z" fill={["#fff", "#ffdc94", "#ffeacc", "#f69c6a"][i%4]}/>
          <path d="M-3 2 7-22h50L67 2Z" fill={i%3 ? "#de663e":"#ba492b"}/>
          <path d="M9-23h7v15H9z" fill="#ba492b"/>
          <path d="M10 10h8v16h-8zm18 0h8v16h-8zm18 0h8v16h-8zM10 36h8v16h-8zm18 0h8v36h-8zm18 0h8v16h-8z" fill="#245976"/>
          <path d="M4 30h56" stroke="#fff" strokeWidth="3"/>
        </g>
      ))}
    </g>
  );
}

function Panorama({ alt }: { alt: string }) {
  return (
    <svg className="lent" viewBox="0 0 1440 344" role="img" aria-label={alt}>
      <defs>
        <pattern id="ribs" width="13" height="70" patternUnits="userSpaceOnUse">
          <path d="M1 0v70" stroke="#983f30" strokeWidth="2"/>
        </pattern>
        <path id="bridge" d="M0 0H290V64C255 -4 35 -4 0 64Z"/>
        <g id="spire">
          <path fill="#fff1c8" d="M-14 0h28v100h-28z"/>
          <path d="M-17 1 -6-21 0-67 6-21 17 1Z" fill="#09455b"/>
          <path d="M-6 33V15a6 6 0 1 1 12 0v18z" fill="#053848"/>
          <circle cy="49" r="9" fill="#fff" stroke="#99492d" strokeWidth="3"/>
          <path d="M0 43v6l5 2" stroke="#053848" strokeWidth="2" fill="none"/>
        </g>
        <g id="tree">
          <path d="M0 0v40" stroke="#053848" strokeWidth="6"/>
          <ellipse rx="21" ry="38" fill="#168781"/>
          <path d="M0-20v44m0-20 10-11M0 14l-11-12" fill="none" stroke="#075e61" strokeWidth="3"/>
        </g>
      </defs>
      <circle cx="1008" cy="94" r="78" fill="#ffda38"/>
      <path d="M0 72Q118 0 272 78T610 122Q725 98 833 134T1025 102Q1190 113 1440 28V260H0" fill="#c7edf6"/>
      <path d="M0 118Q121 68 313 111T696 148Q869 121 952 133T1191 111Q1290 128 1440 74V265H0" fill="#70c7d8"/>
      <path d="M0 107Q254 129 332 161T713 168Q951 185 1109 149T1440 136V244H0" fill="#198c9e"/>
      <Row x={-12} y={142} count={9}/>
      <use href="#spire" x="278" y="76"/>
      <use href="#spire" x="887" y="101"/>
      <use href="#spire" x="940" y="101"/>
      <path d="M875 130l40-26 49 26v60h-89z" fill="#ee9763"/>
      <Row x={551} y={169} count={4}/>
      <Row x={760} y={157} count={11}/>
      <Row x={-12} y={182} count={8}/>
      <path d="M1171 249V153H1289V249Z" fill="#f9e2bb"/>
      <path d="M1162 156l66-72 70 72Z" fill="#ab4d36"/>
      <path d="M1190 175h10v15h-10zm35 0h10v15h-10zm35 0h10v15h-10z" fill="#053848"/>
      {[87,112,367,399,747,1010,1049,1136,1300,1331,1379,1418].map(x => <use key={x} href="#tree" x={x} y={194+x%18}/>)}
      <path d="M0 239H1440V344H0Z" fill="#053848"/>
      <path d="M0 241H1440V300Q1113 341 799 292T0 313Z" fill="#075e72"/>
      <path d="M0 242H1440" stroke="#ffebc5" strokeWidth="7"/>
      <g className="ripples" strokeLinecap="round">
        {Array.from({length: 80}, (_,i) => (
          <path key={i} d={`M${(i*223)%1440} ${250+(i*11)%53}h${17+i%39}`} stroke={i%3 ? "#0c91a6" : "#ffdf99"} strokeWidth={2+i%3} />
        ))}
      </g>
      {[253,543,833].map(x => (
        <g key={x} transform={`translate(${x} 186)`}>
          <use href="#bridge" fill="url(#ribs)" stroke="#983f30" strokeWidth="6"/>
          <path d="M-10 22h20l6 66h-32ZM280 22h20l6 66h-32Z" fill="#e9ba8f" stroke="#92432f" strokeWidth="3"/>
          <path d="M-8 50h14l5 34h-5Z" fill="#bf7856"/>
        </g>
      ))}
      <path d="M199 184H1161" stroke="#783729" strokeWidth="9"/>
      <path d="M199 176H1161" stroke="#983f30" strokeWidth="13" strokeDasharray="2 5"/>
      <path d="M199 170H1161" stroke="#983f30" strokeWidth="3"/>
      <path d="M484 50q12-2 18 8 3-11 16-13m-1 32q9-1 14 6 1-8 10-10m262 8q8-2 14 5 3-10 12-10" stroke="#053848" strokeWidth="3" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export function Where({ copy }: { copy: Content["radvanje"] }) {
  return (
    <section data-section="about" className="where" id={ANCHORS.where} aria-labelledby="where-title">
      <div className="wrap">
        <Title id="where-title" value={copy.title}/>
        <p>{copy.body}</p>
      </div>
      <Panorama alt={copy.alt}/>
    </section>
  );
}
