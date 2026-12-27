import { useId } from "react";

type DivisionSlug = "mosaic" | "civis" | "academy" | "kids";
const palettes: Record<DivisionSlug, [string,string]> = {
  mosaic: ["#38d6c0","#17676d"], civis: ["#79baff","#2563eb"],
  academy: ["#c4a4ff","#7c3aed"], kids: ["#ffd082","#b45309"]
};

export default function DivisionArtwork({slug}: {slug: DivisionSlug}) {
  const id = useId().replace(/:/g, "");
  const [light, dark] = palettes[slug];
  return <svg viewBox="0 0 360 260" className="w-full max-w-sm ca-art" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={light}/><stop offset="1" stopColor={dark}/></linearGradient>
    </defs>
    <g fill="none" stroke={light} opacity=".22">
      {[40,80,120,160,200,240,280,320].map(x => <path key={x} d={`M${x} 10 V250`}/>)}
      {[30,70,110,150,190,230].map(y => <path key={y} d={`M20 ${y} H340`}/>)}
    </g>
    <g stroke={light} strokeWidth="2" fill={`url(#${id})`} strokeLinejoin="round">
      {slug === "mosaic" && [0,1,2].flatMap((r) => [0,1,2].map(c => <path key={r+"-"+c} opacity={.55+(r+c)*.1} d={`M${180+(c-r)*45} ${25+(c+r)*25} l40 22 -40 22 -40 -22 Z`}/>))}
      {slug === "civis" && [0,1,2].map(i => <g key={i} transform={`translate(${i*16} ${-i*14})`}><path d="M92 75 L220 42 L264 72 V195 L92 225 Z" opacity=".8"/><path d="M220 42 V76 L264 72 M113 113 L229 91 M113 135 L229 113 M113 157 L196 141" fill="none" stroke="#e0f2fe"/></g>)}
      {slug === "academy" && [0,1,2].map(i => <g key={i} transform={`translate(0 ${i*39})`}><path d="M65 70 L180 20 L295 70 L180 120 Z" opacity=".85"/><path d="M65 70 V82 L180 132 L295 82 V70" fill="none"/></g>)}
      {slug === "kids" && [0,1,2,3,4,5].map(i => <g key={i} transform={`rotate(${i*60} 180 130)`}><path d="M180 130 L145 72 Q180 20 215 72 Z" opacity=".85"/></g>)}
    </g>
  </svg>;
}
