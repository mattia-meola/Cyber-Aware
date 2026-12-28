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
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-teal-700 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-3xl mx-auto text-center" initial="hidden" animate="visible" variants={fadeIn}>
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <ShieldCheck size={34} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("security.title")}</h1>
            <p className="text-lg md:text-xl text-blue-50">{t("security.subtitle")}</p>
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
