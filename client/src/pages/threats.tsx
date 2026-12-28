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
    <div className="min-h-screen bg-transparent font-sans text-foreground">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-900 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mx-auto text-center" initial="hidden" animate="visible" variants={fadeIn}>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <AlertTriangle size={34} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("threats.title")}</h1>
            <p className="text-lg md:text-xl text-indigo-50">{t("threats.subtitle")}</p>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/60 bg-white/65 py-10 md:py-12 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">{t("threats.title")}</h2>
            <p className="text-slate-600 leading-relaxed">{t("threats.intro")}</p>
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
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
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
