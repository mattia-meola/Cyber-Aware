import { motion } from "framer-motion";
import { Lock, ShieldCheck, RefreshCw, Database, Globe2 } from "lucide-react";
import { fadeIn, staggerChildren } from "@/lib/animations";
import { useLanguage } from "../contexts/LanguageContext";

export default function Security() {
  const { t } = useLanguage();
  const items = [
    { key: "passwords", icon: Lock, title: t("security.passwords"), description: t("security.passwords_desc") },
    { key: "2fa", icon: ShieldCheck, title: t("security.2fa"), description: t("security.2fa_desc") },
    { key: "updates", icon: RefreshCw, title: t("security.updates"), description: t("security.updates_desc") },
    { key: "backup", icon: Database, title: t("security.backup"), description: t("security.backup_desc") },
    { key: "vpn", icon: Globe2, title: t("security.vpn"), description: t("security.vpn_desc") }
  ];

  return (
    <div className="min-h-screen bg-transparent font-sans text-foreground">
      <section className="relative isolate overflow-hidden bg-[#0b2233] py-16 text-white md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50" style={{backgroundImage:"radial-gradient(circle at 78% 45%, rgba(56,214,192,.2), transparent 34%), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px)",backgroundSize:"auto,40px 40px,40px 40px"}} />
        <div className="container relative mx-auto grid items-center gap-10 px-4 lg:grid-cols-[1fr_1fr]">
          <motion.div className="max-w-2xl" initial="hidden" animate="visible" variants={fadeIn}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-semibold text-teal-200">
              <ShieldCheck size={17} /> {t("security.title")}
            </div>
            <h1 className="mb-5 text-4xl font-bold leading-tight md:text-6xl">{t("security.title")}</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-200 md:text-xl">{t("security.subtitle")}</p>
          </motion.div>
          <motion.div className="relative mx-auto w-full max-w-xl" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:"easeOut"}}>
            <div className="absolute inset-8 rounded-full bg-teal-400/10 blur-3xl" aria-hidden="true" />
            <svg viewBox="0 0 520 360" role="img" aria-label={t("security.title")} className="relative w-full drop-shadow-2xl">
              <defs><radialGradient id="secureGlow"><stop stopColor="#38d6c0" stopOpacity=".3"/><stop offset="1" stopColor="#38d6c0" stopOpacity="0"/></radialGradient><linearGradient id="secureShield" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#6ee7d2"/><stop offset="1" stopColor="#0f766e"/></linearGradient></defs>
              <circle cx="260" cy="180" r="155" fill="url(#secureGlow)"/>
              <g fill="none" stroke="#5eead4" strokeOpacity=".35"><circle cx="260" cy="180" r="142" strokeDasharray="4 10" className="ca-secure-orbit"/><circle cx="260" cy="180" r="108" strokeDasharray="2 8"/><path d="M40 180H480M260 18V342M105 65L415 295M415 65L105 295"/></g>
              <g transform="translate(260 180)"><path d="M0 -100L82 -66V5C82 65 39 100 0 120C-39 100 -82 65 -82 5V-66Z" fill="#102f42" stroke="url(#secureShield)" strokeWidth="6"/><path d="M-39 1L-10 30L43 -29" fill="none" stroke="#a7f3d0" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/><circle r="112" fill="none" stroke="#38d6c0" strokeOpacity=".25" strokeWidth="2" className="ca-secure-pulse"/></g>
              {[[92,105],[420,92],[430,265],[90,260],[260,35]].map(([x,y],i)=><g key={i} className="ca-secure-point" style={{animationDelay:`${i*.4}s`}}><circle cx={x} cy={y} r="14" fill="#38d6c0" fillOpacity=".14"/><circle cx={x} cy={y} r="5" fill="#99f6e4"/><path d={`M${x} ${y}L260 180`} stroke="#5eead4" strokeOpacity=".35" strokeDasharray="3 7"/></g>)}
            </svg>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/60 bg-white/65 py-10 md:py-12 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">{t("security.title")}</h2>
            <p className="text-slate-600 leading-relaxed">{t("security.intro")}</p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" variants={staggerChildren} initial="hidden" animate="visible">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <motion.article key={item.key} variants={fadeIn} className="rounded-2xl border border-white/80 bg-white/85 p-6 shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
