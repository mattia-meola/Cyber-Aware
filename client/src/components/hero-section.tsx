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
    <div aria-hidden="true" className="ca-home-network relative w-full overflow-hidden rounded-2xl border">
      <svg viewBox="0 0 480 340" className="block h-[220px] w-full sm:h-[280px] lg:h-[340px]" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="home-network-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0 H0 V32" fill="none" stroke="#9db4ca" strokeOpacity=".10" />
          </pattern>
          <radialGradient id="home-network-halo">
            <stop stopColor="#69b7e8" stopOpacity=".24" />
            <stop offset="1" stopColor="#69b7e8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="480" height="340" fill="url(#home-network-grid)" />
        <ellipse cx="240" cy="170" rx="230" ry="160" fill="url(#home-network-halo)" />
        <g stroke="#78a9d2" strokeWidth="1.7" strokeOpacity=".72" strokeLinejoin="round">
          {connections.map((d, i) => <path key={i} d={d} />)}
        </g>
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i === 3 || i === 6 ? 19 : 12} fill="#4d91c5" fillOpacity=".22" />
            <circle cx={x} cy={y} r={i === 3 || i === 6 ? 7 : 4.5} fill="#b9ddf8" />
            <circle cx={x} cy={y} r="2" fill="#ffffff" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="ca-home-hero relative isolate overflow-hidden px-6 py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute -bottom-48 left-1/4 h-[28rem] w-[28rem] rounded-full bg-cyan-400/[0.08] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.12]" style={{backgroundImage:"linear-gradient(rgba(180,210,235,.16) 1px, transparent 1px),linear-gradient(90deg,rgba(180,210,235,.16) 1px, transparent 1px)",backgroundSize:"56px 56px"}} />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div className="max-w-3xl">
          <p className="ca-home-eyebrow mb-6 text-xs font-bold uppercase tracking-[.24em]">{t("hero.eyebrow")}</p>
          <h1 className="ca-home-title max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.045em] sm:text-5xl lg:text-[4.25rem]">{t("institutional.hero.title")}</h1>
          <p className="ca-home-lead mt-7 max-w-2xl text-lg leading-8 sm:text-xl">{t("hero.body")}</p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link href="/divisioni" className="ca-home-primary inline-flex items-center gap-3 rounded-full px-6 py-3.5 font-semibold">{t("hero.divisions")} <ArrowRight size={19}/></Link>
            <Link href="/progetto" className="ca-home-secondary inline-flex items-center gap-2 font-semibold">{t("hero.project")} <ArrowRight size={17}/></Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[34rem] lg:max-w-none">
          <NetworkGraphic />
          <p className="ca-home-visual-caption mt-4 text-center text-xs font-medium uppercase tracking-[.18em]">Connessioni, competenze, consapevolezza</p>
        </div>
      </div>
      <div className="relative mx-auto mt-16 flex max-w-7xl items-center justify-between border-t pt-5 text-xs">
        <span className="ca-home-bottom-label uppercase tracking-[.16em]">Cyber Aware</span>
        <span className="ca-home-bottom-label">Cultura digitale · Formazione · Sicurezza</span>
      </div>
    </section>
  );
}
