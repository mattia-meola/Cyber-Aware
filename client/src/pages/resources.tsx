import { useState } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { BookOpen, ArrowRight, GraduationCap, Layers, FileText } from "lucide-react";

const resources = [
  { title: "CyberAware Academy", typeKey: 1, descriptionKey: 1, href: "/divisioni/academy", icon: GraduationCap },
  { title: "CIVIS", typeKey: 2, descriptionKey: 2, href: "/divisioni/civis", icon: FileText },
  { title: "MOSAIC", typeKey: 3, descriptionKey: 3, href: "/divisioni/mosaic", icon: Layers }
];

export default function Resources() {
  const { t } = useLanguage();
  const [activeType, setActiveType] = useState("all");
  const types = ["all", ...resources.map((item) => String(item.typeKey))];
  const visibleResources = activeType === "all" ? resources : resources.filter((item) => String(item.typeKey) === activeType);

  return <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
    <section className="bg-gradient-to-br from-[#10243a] to-[#194456] text-white py-16 md:py-24 px-4">
      <div className="mx-auto max-w-5xl text-center">
        <p className="uppercase tracking-widest text-sm font-semibold text-teal-300 mb-3">{t("resources.eyebrow")}</p>
        <h1 className="text-5xl font-semibold tracking-tight mb-5 md:text-7xl">{t("institutional.resources.title")}</h1>
        <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">{t("resources.body")}</p>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="flex items-center gap-3 mb-6"><BookOpen className="text-[#006b68]"/><h2 className="text-2xl md:text-3xl font-bold">{t("resources.library")}</h2></div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label={t("resources.filter")}>
        {types.map((type) => <button key={type} type="button" aria-pressed={activeType === type} onClick={() => setActiveType(type)} className={activeType === type ? "rounded-full bg-[#10243a] px-4 py-2 text-sm font-semibold text-white" : "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#424245] hover:border-teal-700 hover:text-[#006b68]"}>{type === "all" ? t("resources.all") : t("resources.type" + type)}</button>)}
      </div>
      <p className="mb-4 text-sm text-[#6e6e73]" aria-live="polite">{visibleResources.length} {visibleResources.length === 1 ? t("resources.count.one") : t("resources.count.many")}</p>
      <div className="grid gap-6 md:grid-cols-3">
        {visibleResources.map(({title,typeKey,descriptionKey,href,icon: Icon}) => <article key={title} className="bg-white rounded-2xl border border-[#d2d2d7] p-6 shadow-sm flex flex-col">
          <div className="w-12 h-12 rounded-xl bg-[#e8e8ed] text-[#006b68] flex items-center justify-center mb-5"><Icon size={24} aria-hidden="true"/></div>
          <p className="text-sm font-semibold text-[#006b68] mb-2">{t("resources.type" + typeKey)}</p><h3 className="text-xl font-bold mb-2">{title}</h3><p className="text-[#515154] mb-5 flex-1">{t("resources.desc" + descriptionKey)}</p>
          <Link href={href} className="inline-flex items-center gap-2 font-semibold text-[#006b68] hover:underline">{t("resources.open")} <ArrowRight size={18}/></Link>
        </article>)}
      </div>
      <p className="text-sm text-[#515154] mt-6">{t("resources.note")}</p>
      <div className="mt-12 rounded-2xl bg-[#193d50] p-6"><h2 className="text-xl font-bold">{t("resources.guide.title")}</h2><p className="mt-2 max-w-3xl leading-7 text-[#515154]">{t("resources.guide.body")}</p><p className="mt-3 text-sm text-[#515154]">{t("resources.guide.links")} <Link href="/notizie" className="font-semibold text-[#006b68] underline">{t("resources.news")}</Link> e <Link href="/press" className="font-semibold text-[#006b68] underline">{t("resources.press")}</Link>.</p></div>
    </section>
  </div>;
}
