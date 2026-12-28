import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const points = [[34,190],[100,82],[120,264],[185,164],[244,60],[252,280],[326,162],[395,76],[447,144],[410,258]];
const paths = ["M34 190 L100 82 L185 164 L244 60 L326 162 L395 76 L447 144","M34 190 L120 264 L185 164 L252 280 L326 162","M100 82 L120 264","M244 60 L252 280","M395 76 L410 258"];

function NetworkGraphic() {
  return (
    <div aria-hidden="true" className="ca-home-network mx-auto w-full max-w-5xl">
      <svg viewBox="0 0 480 340" className="block h-[210px] w-full sm:h-[270px] lg:h-[320px]" fill="none">
        <defs>
          <pattern id="home-network-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#9db4ca" strokeOpacity=".12"/></pattern>
          <radialGradient id="home-network-halo"><stop stopColor="#69b7e8" stopOpacity=".22"/><stop offset="1" stopColor="#69b7e8" stopOpacity="0"/></radialGradient>
        </defs>
        <rect width="480" height="340" fill="url(#home-network-grid)"/>
        <ellipse cx="240" cy="170" rx="230" ry="160" fill="url(#home-network-halo)"/>
        <g stroke="#78a9d2" strokeWidth="1.7" strokeOpacity=".75">{paths.map((d,i)=><path key={i} d={d}/>)}</g>
        {points.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===3||i===6?18:12} fill="#4d91c5" fillOpacity=".2"/><circle cx={x} cy={y} r={i===3||i===6?7:4.5} fill="#b9ddf8"/><circle cx={x} cy={y} r="2" fill="#fff"/></g>)}
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="ca-home-hero relative isolate overflow-hidden px-5 pb-12 pt-16 text-center sm:pb-16 sm:pt-20 lg:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0"><div className="absolute inset-0 opacity-[.10]" style={{backgroundImage:"linear-gradient(rgba(180,210,235,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(180,210,235,.18) 1px,transparent 1px)",backgroundSize:"64px 64px"}}/><div className="absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[.09] blur-3xl"/></div>
      <div className="relative mx-auto max-w-5xl">
        <p className="ca-home-eyebrow mb-5 text-xs font-semibold uppercase tracking-[.22em]">{t("hero.eyebrow")}</p>
        <h1 className="ca-home-title mx-auto max-w-5xl text-4xl font-semibold leading-[1.04] tracking-[-.045em] sm:text-5xl md:text-6xl lg:text-7xl">{t("institutional.hero.title")}</h1>
        <p className="ca-home-lead mx-auto mt-6 max-w-3xl text-lg leading-8 sm:text-xl">{t("hero.body")}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/divisioni" className="ca-home-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold">{t("hero.divisions")} <ArrowRight size={18}/></Link>
          <Link href="/progetto" className="ca-home-secondary inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold">{t("hero.project")} <ArrowRight size={18}/></Link>
        </div>
      </div>
      <div className="relative mx-auto mt-10 max-w-6xl sm:mt-14"><NetworkGraphic /></div>
    </section>
  );
}
