import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#10243A] px-4 py-16 text-white md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{backgroundImage: "radial-gradient(circle at 80% 45%, #267d82 0%, transparent 42%), linear-gradient(90deg, #ffffff0a 1px, transparent 1px), linear-gradient(#ffffff0a 1px, transparent 1px)", backgroundSize: "auto, 48px 48px, 48px 48px"}} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-white/5 px-4 py-2 text-sm font-semibold text-[#38D6C0]"><span className="h-2 w-2 rounded-full bg-[#38D6C0]" aria-hidden="true"/> Ecosistema Cyber Aware</p>
          <h1 className="mb-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">Conoscenza e consapevolezza digitale.</h1>
          <p className="mb-8 max-w-2xl text-lg leading-8 text-slate-200">Cyber Aware collega intelligence, assistenza documentale e formazione in un ecosistema di progetti rivolto a cittadini, organizzazioni e giovani.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/divisioni" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] px-6 py-3 font-semibold text-[#10243A] hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Esplora le divisioni <ArrowRight size={20}/></Link>
            <Link href="/progetto" className="inline-flex items-center rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Il progetto</Link>
          </div>
        </div>
        <div aria-hidden="true" className="relative w-full overflow-hidden rounded-2xl border border-sky-300/20 bg-[#10243A]">
          <style>{`
            @keyframes hero-node-glow { 0%, 100% { opacity: .16; } 50% { opacity: .38; } }
            .hero-node-glow { animation: hero-node-glow 4s ease-in-out infinite; }
            @media (prefers-reduced-motion: reduce) { .hero-node-glow { animation: none; } }
          `}</style>
          <svg viewBox="0 0 480 340" className="block h-auto w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 H 0 V 48" fill="none" stroke="#78b8e9" strokeOpacity=".18" strokeWidth="1.5"/>
              </pattern>
            </defs>
            <rect width="480" height="340" fill="url(#hero-grid)"/>
            <g stroke="#70baff" strokeWidth="2" strokeOpacity=".8">
              <path d="M 30 205 L 100 90 L 180 170 L 245 75 L 325 170 L 400 80 L 455 145 L 325 170 L 405 260 M 30 205 L 115 270 L 180 170 L 245 280 L 325 170 M 100 90 L 115 270 M 245 75 L 245 280"/>
            </g>
            {[[30,205],[100,90],[180,170],[245,75],[325,170],[400,80],[455,145],[115,270],[245,280],[405,260]].map(([x,y]) => <g key={x}>
              <circle className="hero-node-glow" style={{animationDelay: `${-(x % 5)}s`}} cx={x} cy={y} r="15" fill="#55adff" opacity=".19"/>
              <circle cx={x} cy={y} r="6" fill="#91d2ff"/>
            </g>)}
          </svg>
        </div>