import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const nodes = [
  [34, 190], [100, 82], [120, 264], [185, 164],
  [244, 60], [252, 280], [326, 162], [395, 76], [447, 144], [410, 258]
];
const connections = [
  "M34 190 L100 82 L185 164 L244 60 L326 162 L395 76 L447 144 L326 162 L410 258",
  "M34 190 L120 264 L185 164 L252 280 L326 162",
  "M100 82 L120 264", "M244 60 L252 280", "M395 76 L410 258"
];

function NetworkGraphic() {
  return (
    <div aria-hidden="true" className="relative w-full overflow-hidden rounded-2xl border border-sky-300/20 bg-[#10243A]">
      <style>{`
        @keyframes network-pulse { 0%, 100% { opacity: .18; } 50% { opacity: .55; } }
        @keyframes network-flow { to { stroke-dashoffset: -120; } }
        .network-pulse { animation: network-pulse 4s ease-in-out infinite; }
        .network-flow { stroke-dasharray: 4 116; animation: network-flow 9s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .network-pulse, .network-flow { animation: none; }
          .network-flow { display: none; }
        }
      `}</style>
      <svg viewBox="0 0 480 340" className="block h-auto w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="network-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0 H0 V32" fill="none" stroke="#78b8e9" strokeOpacity=".13" />
          </pattern>
          <radialGradient id="network-halo">
            <stop stopColor="#38D6C0" stopOpacity=".16" />
            <stop offset="1" stopColor="#38D6C0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="340" fill="url(#network-grid)" />
        <ellipse cx="240" cy="170" rx="230" ry="160" fill="url(#network-halo)" />
        <g stroke="#70baff" strokeWidth="1.6" strokeOpacity=".65" strokeLinejoin="round">
          {connections.map((d, i) => <path key={i} d={d} />)}
        </g>
        <g stroke="#b5f9ff" strokeWidth="2.8" strokeLinecap="round">
          {connections.map((d, i) => <path key={i} d={d} className="network-flow" style={{animationDelay: `-${i * 1.7}s`}} />)}
        </g>
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i === 3 || i === 6 ? 20 : 13} fill="#55adff" className="network-pulse" style={{animationDelay: `-${i * .45}s`}} />
            <circle cx={x} cy={y} r={i === 3 || i === 6 ? 8 : 5} fill={i === 3 || i === 6 ? "#38D6C0" : "#91d2ff"} />
            <circle cx={x} cy={y} r="2" fill="#e0fbff" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="ca-apple-hero relative overflow-hidden bg-[#05080d] px-4 pb-10 pt-20 text-white md:pb-14 md:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{backgroundImage: "radial-gradient(circle at 80% 45%, #267d82 0%, transparent 42%), linear-gradient(90deg, #ffffff0a 1px, transparent 1px), linear-gradient(#ffffff0a 1px, transparent 1px)", backgroundSize: "auto, 48px 48px, 48px 48px"}} />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <div className="max-w-5xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-teal-300">{t("hero.eyebrow")}</p>
          <h1 className="mb-6 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[5.5rem]">{t("institutional.hero.title")}</h1>
          <p className="mx-auto mb-8 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">{t("hero.body")}</p>
          <div className="flex flex-wrap items-center justify-center gap-7">
            <Link href="/divisioni" className="inline-flex items-center gap-2 rounded-full bg-[#38D6C0] px-6 py-3 font-semibold text-[#10243A] hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{t("hero.divisions")} <ArrowRight size={20}/></Link>
            <Link href="/progetto" className="inline-flex items-center gap-1 font-semibold text-sky-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{t("hero.project")}</Link>
          </div>
        </div>
        <div className="mt-14 w-full max-w-6xl md:mt-16"><NetworkGraphic /></div>
      </div>
    </section>
  );
}
