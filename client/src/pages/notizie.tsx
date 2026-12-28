import { useState } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Newspaper, Layers, BookOpen } from "lucide-react";

const updates = [
  { titleKey: "news.item.identity", categoryKey: "institutional", descriptionKey: "news.item.identity.body", href: "/progetto", icon: Layers },
  { titleKey: "news.item.education", categoryKey: "projects", descriptionKey: "news.item.education.body", href: "/divisioni/academy", icon: BookOpen }
];

export default function Notizie() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const categories = ["all", ...Array.from(new Set(updates.map((item) => item.categoryKey)))];
  const visibleUpdates = activeCategory === "all" ? updates : updates.filter((item) => item.categoryKey === activeCategory);

  return <div className="min-h-screen bg-transparent text-slate-100">
    <section className="bg-gradient-to-br from-[#10243a] to-[#194456] text-white py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <p className="uppercase tracking-widest text-sm font-semibold text-teal-300 mb-3">{t("news.eyebrow")}</p>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{t("institutional.news.title")}</h1>
        <p className="text-lg md:text-xl text-slate-200 max-w-3xl">{t("news.body")}</p>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="flex items-center gap-3 mb-6"><Newspaper className="text-teal-300"/><h2 className="text-2xl md:text-3xl font-bold">{t("news.featured")}</h2></div>
      <p className="text-slate-300 mb-5">{t("news.intro")}</p>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t("news.filter")}>
        {categories.map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)} className={activeCategory === category ? "rounded-full bg-[#10243a] px-4 py-2 text-sm font-semibold text-white" : "rounded-full border border-slate-300 bg-[#17394a] px-4 py-2 text-sm font-semibold text-slate-200 hover:border-teal-700 hover:text-teal-300"}>{category === "all" ? t("news.all") : t("news.category." + category)}</button>)}
      </div>
      <p className="mb-4 text-sm text-slate-400" aria-live="polite">{visibleUpdates.length} {visibleUpdates.length === 1 ? t("news.count.one") : t("news.count.many")}</p>
      <div className="grid gap-6 md:grid-cols-2">
        {visibleUpdates.map(({titleKey, categoryKey, descriptionKey, href, icon: Icon}) => <article key={titleKey} className="bg-[#17394a] rounded-2xl border border-teal-100/15 overflow-hidden shadow-sm">
          <div className="bg-[#1b4655] p-8 text-teal-300"><Icon size={40} aria-hidden="true"/></div>
          <div className="p-6 md:p-8"><p className="text-sm font-semibold text-teal-300 mb-2">{t("news.category." + categoryKey)}</p><h3 className="text-2xl font-bold mb-3">{t(titleKey)}</h3><p className="text-slate-300 mb-5">{t(descriptionKey)}</p>
          <Link href={href} className="inline-flex items-center gap-2 font-semibold text-teal-300 hover:underline">{t("news.read")} <ArrowRight size={18}/></Link></div>
        </article>)}
      </div>
      <section className="mt-12 rounded-3xl bg-[#17394a] p-7 md:p-9">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">{t("news.editorial")}</p>
        <h2 className="mt-2 text-2xl font-bold">{t("news.editorial.title")}</h2>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">{t("news.editorial.body1")}</p>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">{t("news.editorial.body2")}</p>
      </section>
      <div className="mt-12 grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-teal-100/15 bg-[#17394a] p-6"><h2 className="text-xl font-bold mb-2">{t("news.resources.title")}</h2><p className="text-slate-300 mb-3">{t("news.resources.body")}</p><Link href="/risorse" className="inline-flex items-center gap-2 font-semibold text-teal-300 hover:underline">{t("news.resources.link")} <ArrowRight size={18}/></Link></div><div className="rounded-2xl border border-teal-100/15 bg-[#17394a] p-6"><h2 className="text-xl font-bold mb-2">{t("news.press.title")}</h2><p className="text-slate-300 mb-3">{t("news.press.body")}</p><Link href="/press" className="inline-flex items-center gap-2 font-semibold text-teal-300 hover:underline">{t("news.press.link")} <ArrowRight size={18}/></Link></div></div>
    </section>
  </div>;
}
