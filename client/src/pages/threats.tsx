import { motion } from "framer-motion";
import { AlertTriangle, Bug, Lock, Users, Server, Mail } from "lucide-react";
import { fadeIn, staggerChildren } from "@/lib/animations";
import { useLanguage } from "../contexts/LanguageContext";

export default function Threats() {
  const { t } = useLanguage();
  const items = [
    { key: "phishing", icon: Mail, title: t("threats.phishing"), description: t("threats.phishing_desc") },
    { key: "malware", icon: Bug, title: t("threats.malware"), description: t("threats.malware_desc") },
    { key: "ransomware", icon: Lock, title: t("threats.ransomware"), description: t("threats.ransomware_desc") },
    { key: "social", icon: Users, title: t("threats.social"), description: t("threats.social_desc") },
    { key: "ddos", icon: Server, title: t("threats.ddos"), description: t("threats.ddos_desc") }
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f7] font-sans text-[#1d1d1f]">
      <section className="relative isolate overflow-hidden bg-[#091525] pb-10 pt-20 text-white md:pb-14 md:pt-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50" style={{backgroundImage:"radial-gradient(circle at 78% 45%, rgba(220,65,75,.22), transparent 34%), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px)",backgroundSize:"auto,40px 40px,40px 40px"}} />
        <div className="container relative mx-auto flex flex-col items-center gap-8 px-4 text-center">
          <motion.div className="mx-auto max-w-5xl" initial="hidden" animate="visible" variants={fadeIn}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-300/30 bg-rose-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-rose-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" aria-hidden="true" /> {t("threats.title")}
            </div>
            <h1 className="mx-auto mb-6 max-w-5xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] md:text-7xl">{t("threats.title")}</h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">{t("threats.subtitle")}</p>
          </motion.div>
          <motion.div className="relative mx-auto mt-4 w-full max-w-4xl" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.8,ease:"easeOut"}}>
            <div className="absolute inset-8 rounded-full bg-rose-500/10 blur-3xl" aria-hidden="true" />
            <svg viewBox="0 0 520 360" role="img" aria-label={t("threats.title")} className="relative w-full drop-shadow-2xl">
              <defs>
                <radialGradient id="threatGlow"><stop stopColor="#fb7185" stopOpacity=".32"/><stop offset="1" stopColor="#fb7185" stopOpacity="0"/></radialGradient>
                <linearGradient id="threatShield" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fb7185"/><stop offset="1" stopColor="#7f1d1d"/></linearGradient>
              </defs>
              <circle cx="260" cy="180" r="155" fill="url(#threatGlow)"/>
              <g fill="none" stroke="#fb7185" strokeOpacity=".35">
                <circle cx="260" cy="180" r="142" strokeDasharray="5 9" className="ca-threat-orbit"/>
                <circle cx="260" cy="180" r="108" strokeDasharray="2 8"/>
                <path d="M40 180H480M260 18V342M105 65L415 295M415 65L105 295"/>
              </g>
              <g className="ca-threat-scan"><path d="M260 30V330" stroke="#fda4af" strokeWidth="2" strokeDasharray="5 8" opacity=".8"/></g>
              <g transform="translate(260 180)">
                <path d="M0 -88L72 -58V5C72 57 34 88 0 106C-34 88 -72 57 -72 5V-58Z" fill="#12263c" stroke="url(#threatShield)" strokeWidth="5"/>
                <path d="M0 -57L46 -38V5C46 39 23 62 0 76C-23 62 -46 39 -46 5V-38Z" fill="#fb7185" fillOpacity=".10" stroke="#fda4af" strokeOpacity=".65"/>
                <path d="M0 -29V17M0 39V41" stroke="#fecdd3" strokeWidth="10" strokeLinecap="round"/>
              </g>
              {[[92,105],[420,92],[430,265],[90,260],[260,35]].map(([x,y],i)=><g key={i} className="ca-threat-point" style={{animationDelay:`${i*.45}s`}}><circle cx={x} cy={y} r="15" fill="#fb7185" fillOpacity=".12"/><circle cx={x} cy={y} r="5" fill="#fda4af"/><path d={`M${x} ${y}L260 180`} stroke="#fb7185" strokeOpacity=".35" strokeDasharray="3 7"/></g>)}
            </svg>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-[#d2d2d7] bg-[#f5f5f7] py-14 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[#1d1d1f] md:text-4xl">{t("threats.title")}</h2>
            <p className="text-lg leading-8 text-[#515154]">{t("threats.intro")}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" variants={staggerChildren} initial="hidden" animate="visible">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <motion.article key={item.key} variants={fadeIn} className="group rounded-3xl border border-[#d2d2d7] bg-[#f5f5f7] p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl md:p-9">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1edff] text-[#5b45a8]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#1d1d1f]">{item.title}</h3>
                  <p className="text-lg leading-8 text-[#515154]">{item.description}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
