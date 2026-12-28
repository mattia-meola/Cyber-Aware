import DivisionArtwork from "@/components/division-artwork";
import { Link, useRoute } from "wouter";
import { ArrowRight, ArrowLeft, Layers, FileText, GraduationCap, Sparkles } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const divisions = [
  { slug: "mosaic", audienceKey: "division.organizations", focusKey: "division.mosaic.scope", related: ["academy","civis"], name: "MOSAIC", labelKey: "division.mosaic.label", statusKey: "division.mosaic.status", color: "#007d78", icon: Layers, descriptionKey: "division.mosaic.description" },
  { slug: "civis", audienceKey: "division.citizens", focusKey: "division.civis.focus", related: ["mosaic","kids"], name: "CIVIS", labelKey: "division.civis.label", statusKey: "division.civis.status", color: "#2563eb", icon: FileText, descriptionKey: "division.civis.description" },
  { slug: "academy", audienceKey: "division.professionals", focusKey: "division.academy.focus", related: ["mosaic","kids"], name: "CyberAware Academy", labelKey: "division.academy.label", statusKey: "division.academy.status", color: "#7c3aed", icon: GraduationCap, descriptionKey: "division.academy.description" },
  { slug: "kids", audienceKey: "division.children_families", focusKey: "division.kids.focus", related: ["academy","civis"], name: "CyberAware Kids", labelKey: "division.kids.label", statusKey: "division.kids.status", color: "#b45309", icon: Sparkles, descriptionKey: "division.kids.description" }
];

export default function Ecosystem() {
  const { t } = useLanguage();
  const [matched, params] = useRoute("/divisioni/:slug");
  const current = matched ? divisions.find(d => d.slug === params?.slug) : undefined;
  return (
    <div className="bg-transparent text-slate-100 min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10243a] to-[#194456] text-white py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div><Link href={current ? "/divisioni" : "/"} className="inline-flex items-center gap-2 text-slate-200 mb-6 hover:underline"><ArrowLeft size={18}/>{current ? t("division.back_all") : t("division.back_home")}</Link>
          <p className="uppercase tracking-[0.2em] text-xs md:text-sm font-semibold text-teal-300 mb-4">{t("division.eyebrow")}</p>
          {current && <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#17394a]/10 px-3 py-1.5 text-xs font-semibold text-slate-100 mb-4"><span className="h-2 w-2 rounded-full" style={{backgroundColor: current.color}} aria-hidden="true"/>{t(current.labelKey)}</div>}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">{current?.name ?? (matched ? t("division.not_found") : t("division.page_title"))}</h1>
          <p className="text-lg md:text-xl leading-relaxed max-w-3xl text-slate-200">{current ? t(current.descriptionKey) : (matched ? t("division.not_available") : t("division.overview"))}</p>
          {current && <div className="mt-7 flex flex-wrap gap-2"><span className="rounded-full bg-[#17394a]/10 px-3 py-1.5 text-xs font-medium text-slate-100">{t("division.audience")}: {t(current.audienceKey)}</span><span className="rounded-full bg-[#17394a]/10 px-3 py-1.5 text-xs font-medium text-slate-100">{t("division.status")}: {t(current.statusKey)}</span></div>}</div>
          {current && <div className="flex justify-center"><DivisionArtwork slug={current.slug as "mosaic" | "civis" | "academy" | "kids"}/></div>}
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 py-12">
        {current ? (
          <section className="bg-[#17394a] rounded-3xl border border-teal-100/15 shadow-sm p-6 md:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-teal-100/10 pb-6">
              <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{backgroundColor: current.color + "14"}}><current.icon size={26} color={current.color}/></span><div><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{t("division.sheet")}</p><p className="font-semibold" style={{color: current.color}}>{t(current.labelKey)}</p></div></div>
              <span className="rounded-full border border-teal-100/15 bg-[#143447] px-3 py-1.5 text-xs font-semibold text-slate-200">{t(current.statusKey)}</span>
            </div>
            <h2 className="text-2xl font-bold mt-7 mb-3">{t("division.project")}</h2>
            <p className="text-slate-200 leading-relaxed max-w-3xl">{t(current.descriptionKey)}</p>
            <div className="grid gap-4 md:grid-cols-2 mt-7">
              <div className="rounded-2xl border border-teal-100/15 bg-[#143447]/80 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">{t("division.audience_heading")}</p><p className="font-semibold text-slate-100">{t(current.audienceKey)}</p></div>
              <div className="rounded-2xl border border-teal-100/15 bg-[#143447]/80 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">{t("division.focus_heading")}</p><p className="font-semibold text-slate-100">{t(current.focusKey)}</p></div>
            </div>
            {current.slug === "mosaic" && <div className="mt-8 space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-3">{t("division.mosaic.heading")}</h3>
                <p className="text-slate-200 max-w-3xl">{t("division.mosaic.body")}</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3">{t("division.examples")}</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["division.mosaic.case1", "division.mosaic.case1_desc"],
                    ["division.mosaic.case2", "division.mosaic.case2_desc"],
                    ["division.mosaic.case3", "division.mosaic.case3_desc"]
                  ].map(([title, desc]) => <div key={title} className="rounded-xl border border-teal-100/15 p-5"><h4 className="font-semibold mb-2">{t(title)}</h4><p className="text-slate-300">{t(desc)}</p></div>)}
                </div>
                <p className="text-sm text-slate-400 mt-3">{t("division.illustrative")}</p>
              </section>
              <section className="rounded-xl bg-[#143447] p-5">
                <h3 className="text-xl font-bold mb-2">{t("division.product_overview")}</h3>
                <p className="text-slate-200">{t("division.mosaic.scope")} · {t("division.organizations")} · {t("division.mosaic.status")}</p>
              </section>
            </div>}
            {current.slug === "civis" && <div className="mt-8 space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-3">{t("division.civis.heading")}</h3>
                <p className="text-slate-200 max-w-3xl">{t("division.civis.body")}</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3">{t("division.civis.cases")}</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["division.civis.case1", "division.civis.case1_desc"],
                    ["division.civis.case2", "division.civis.case2_desc"],
                    ["division.civis.case3", "division.civis.case3_desc"]
                  ].map(([title, desc]) => <div key={title} className="rounded-xl border border-teal-100/15 p-5"><h4 className="font-semibold mb-2">{t(title)}</h4><p className="text-slate-300">{t(desc)}</p></div>)}
                </div>
                <p className="text-sm text-slate-400 mt-3">{t("division.illustrative")}</p>
              </section>
              <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">{t("division.demo_data")}</p>
                <h3 className="text-xl font-bold mt-2 mb-4">{t("division.demo_archive")}</h3>
                <div className="space-y-3">
                  {[
                    ["division.doc_example", "division.doc_illustrative"],
                    ["division.reminder", "division.deadline"],
                    ["division.demo_form", "division.draft"]
                  ].map(([title, desc]) => <div key={title} className="rounded-xl bg-[#17394a] border border-blue-100 p-4 flex items-center gap-3"><FileText size={22} className="text-blue-700 shrink-0"/><div><p className="font-semibold">{t(title)}</p><p className="text-sm text-slate-300">{t(desc)}</p></div></div>)}
                </div>
                <p className="text-sm text-slate-300 mt-4">{t("division.noninteractive")}</p>
              </section>
              <section className="rounded-xl bg-[#143447] p-5">
                <h3 className="text-xl font-bold mb-2">{t("division.civis.status_heading")}</h3>
                <p className="text-slate-200">{t("division.civis.status_body")}</p>
              </section>
            </div>}
            {current.slug === "academy" && <div className="mt-8 space-y-8">
              <section className="rounded-2xl bg-violet-50 border border-violet-100 p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-violet-700">CyberAware Academy · {t("division.academy.label")}</p>
                <h3 className="text-2xl font-bold mt-2 mb-3">{t("division.academy.tagline")}</h3>
                <p className="text-slate-200 max-w-3xl">{t("division.academy.body")}</p>
              </section>
              <section>
                <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                  <div><p className="text-xs font-bold uppercase tracking-widest text-violet-700">{t("division.demo_catalog")}</p><h3 className="text-xl font-bold mt-1">{t("division.training_paths")}</h3></div>
                  <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-semibold">{t("division.demo_simulated")}</span>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    {name:"Digital Foundations",levelKey:"division.level_basic",durationKey:"division.duration1",descKey:"division.course1_desc"},
                    {name:"Professional Growth",levelKey:"division.level_intermediate",durationKey:"division.duration2",descKey:"division.course2_desc"},
                    {name:"Leadership & Innovation",levelKey:"division.level_advanced",durationKey:"division.duration3",descKey:"division.course3_desc"},
                    {name:"Digital Skills for Teams",levelKey:"division.level_business",durationKey:"division.duration4",descKey:"division.course4_desc"}
                  ].map(course => <article key={course.name} className="rounded-2xl border border-teal-100/15 bg-[#17394a] p-5">
                    <div className="flex items-center justify-between gap-2"><span className="text-xs font-semibold uppercase tracking-wide text-violet-700">{t(course.levelKey)}</span><GraduationCap size={20} className="text-violet-600"/></div>
                    <h4 className="font-bold text-lg mt-3">{course.name}</h4>
                    <p className="text-slate-300 mt-2">{t(course.descKey)}</p>
                    <p className="text-sm text-slate-400 mt-4">{t(course.durationKey)}</p>
                  </article>)}
                </div>
                <p className="text-sm text-slate-400 mt-3">{t('division.course_disclaimer')}</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-4">{t('division.academy.experience')}</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["01","division.academy.step1","division.academy.step1_desc"],
                    ["02","division.academy.step2","division.academy.step2_desc"],
                    ["03","division.academy.step3","division.academy.step3_desc"]
                  ].map(([number,title,desc]) => <div key={number} className="rounded-xl bg-[#143447] p-5"><span className="text-sm font-bold text-violet-700">{number}</span><h4 className="font-semibold mt-2 mb-1">{t(title)}</h4><p className="text-slate-300 text-sm">{t(desc)}</p></div>)}
                </div>
                <p className="text-sm text-slate-400 mt-3">{t('division.planned_experience')}</p>
              </section>
              <section className="rounded-2xl border border-teal-100/15 p-6">
                <h3 className="text-xl font-bold mb-2">{t("division.evolving")}</h3>
                <p className="text-slate-200">{t("division.academy.status_body")}</p>
                <p className="text-sm text-slate-400 mt-3">{t("division.no_unverified")}</p>
              </section>
              <section className="rounded-2xl bg-slate-950 text-white p-6 md:p-8">
                <p className="text-xs uppercase tracking-widest text-violet-300 font-bold">CyberAware Academy</p>
                <h3 className="text-2xl font-bold mt-2">{t("division.academy.tagline2")}</h3>
                <p className="text-slate-300 mt-2 max-w-2xl">{t('division.academy.cta')}</p>
                <span className="inline-flex mt-5 rounded-full bg-[#17394a]/10 px-4 py-2 text-sm font-semibold">{t("division.in_development")}</span>
              </section>
            </div>}
            {current.slug === "kids" && <div className="mt-8 space-y-8">
              <section className="rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-800">CyberAware Kids · {t("division.kids.audience")}</p>
                <h3 className="text-3xl font-extrabold mt-3 mb-3 text-slate-100">{t("division.kids.tagline")}</h3>
                <p className="text-slate-200 max-w-3xl">{t("division.kids.body")}</p>
                <span className="inline-flex mt-5 rounded-full bg-[#17394a]/80 border border-amber-200 px-4 py-2 text-sm font-semibold text-amber-900">{t("division.kids.audience")}</span>
              </section>
              <section>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700">{t("division.kids.activities")}</p>
                <h3 className="text-xl font-bold mt-1 mb-4">{t("division.kids.activities_heading")}</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    {emoji:"🧩",title:"division.kids.logic",desc:"division.kids.logic_desc",tag:"division.kids.reasoning"},
                    {emoji:"🎨",title:"division.kids.creative",desc:"division.kids.creative_desc",tag:"division.kids.creativity"},
                    {emoji:"🌱",title:"division.kids.together",desc:"division.kids.together_desc",tag:"division.kids.collaboration"}
                  ].map(activity => <article key={t(activity.title)} className="rounded-2xl border border-teal-100/15 bg-[#17394a] p-5 shadow-sm">
                    <span className="text-3xl" aria-hidden="true">{activity.emoji}</span>
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-700 mt-4">{t(activity.tag)}</p>
                    <h4 className="text-lg font-bold mt-1">{t(activity.title)}</h4>
                    <p className="text-slate-300 mt-2">{t(activity.desc)}</p>
                  </article>)}
                </div>
                <p className="text-sm text-slate-400 mt-3">{t("division.kids.disclaimer")}</p>
              </section>
              <section className="rounded-2xl bg-[#17394a] border border-teal-100/15 p-6">
                <h3 className="text-xl font-bold mb-4">{t("division.kids.journey")}</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["01","division.kids.explore","division.kids.explore_desc"],
                    ["02","division.kids.experiment","division.kids.experiment_desc"],
                    ["03","division.kids.share","division.kids.share_desc"]
                  ].map(([number,title,desc]) => <div key={number} className="rounded-xl bg-amber-50 p-5"><span className="text-sm font-extrabold text-amber-800">{number}</span><h4 className="font-bold mt-2">{title}</h4><p className="text-sm text-slate-300 mt-1">{desc}</p></div>)}
                </div>
              </section>
              <section className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
                <h3 className="text-xl font-bold mb-2">{t("division.kids.family_heading")}</h3>
                <p className="text-slate-200">{t("division.kids.family_body")}</p>
              </section>
              <section className="rounded-3xl bg-slate-900 text-white p-6 md:p-8">
                <p className="text-xs uppercase tracking-widest text-amber-300 font-bold">CyberAware Kids</p>
                <h3 className="text-2xl font-extrabold mt-2">{t("division.kids.tagline2")}</h3>
                <p className="text-slate-300 mt-2 max-w-2xl">{t('division.kids.cta')}</p>
                <span className="inline-flex mt-5 rounded-full bg-[#17394a]/10 px-4 py-2 text-sm font-semibold">{t("division.in_development")}</span>
              </section>
            </div>}
            <p className="mt-6 font-semibold" style={{color: current.color}}>{t("division.status")}: {t(current.statusKey)}</p>
            <h3 className="text-xl font-bold mt-8 mb-3">{t("division.explore")}</h3>
            <div className="flex flex-wrap gap-3">
              {divisions.filter(d => current.related.includes(d.slug)).map(d => <Link key={d.slug} href={`/divisioni/${d.slug}`} className="rounded-xl border border-teal-100/15 px-4 py-2 font-semibold hover:bg-[#143447]" style={{color:d.color}}>{d.name} →</Link>)}
            </div>
            <Link href="/divisioni" className="inline-flex gap-2 items-center text-blue-700 mt-6 hover:underline"><ArrowLeft size={18}/> {t("division.back_divisions")}</Link>
          </section>
        ) : !matched ? (
          <>
            <section className="mb-10 rounded-3xl border border-teal-100/15 bg-[#17394a] p-7 md:p-9 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-widest text-teal-300">{t("division.ecosystem")}</p>
              <h2 className="text-2xl md:text-3xl font-bold mt-2">{t("division.overview_heading")}</h2>
              <p className="text-slate-300 mt-3 max-w-3xl">{t("division.overview_body")}</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-7">
                {[
                  {label:"MOSAIC",sub:"Organizzazioni",color:"#007d78"},
                  {label:"CIVIS",sub:"Cittadini",color:"#2563eb"},
                  {label:"ACADEMY",sub:"Professionisti",color:"#7c3aed"},
                  {label:"KIDS",sub:"Bambini e famiglie",color:"#b45309"}
                ].map(item => <div key={item.label} className="rounded-xl bg-[#143447] p-4 border-l-4" style={{borderColor:item.color}}>
                  <p className="font-bold" style={{color:item.color}}>{item.label}</p>
                  <p className="text-sm text-slate-300 mt-1">{item.sub}</p>
                </div>)}
              </div>
            </section>
            <div className="grid gap-6 md:grid-cols-2">
            {divisions.map(d => <Link key={d.slug} href={`/divisioni/${d.slug}`} className="bg-[#17394a] rounded-3xl border border-teal-100/15 p-7 shadow-sm hover:shadow-lg transition-shadow focus-visible:outline focus-visible:outline-2" style={{borderTop: `4px solid ${d.color}`}}>
              <div className="mb-4 flex justify-center rounded-2xl bg-[#10243a] p-3"><DivisionArtwork slug={d.slug as "mosaic" | "civis" | "academy" | "kids"}/></div><div className="flex items-center justify-between gap-2"><d.icon size={32} color={d.color}/><span className="text-xs font-semibold rounded-full bg-[#193d50] px-3 py-1 text-slate-200">{t(d.statusKey)}</span></div>
              <p className="mt-4 text-sm font-semibold" style={{color:d.color}}>{t(d.labelKey)}</p>
              <h2 className="text-2xl font-bold mt-1">{d.name}</h2>
              <p className="text-slate-300 my-3">{t(d.descriptionKey)}</p>
              <p className="text-sm text-slate-300">{t("division.audience")}: {t(d.audienceKey)}</p>
              <span className="inline-flex items-center gap-2 mt-4 font-semibold" style={{color:d.color}}>{t("division.discover")} <ArrowRight size={18}/></span>
            </Link>)}
            </div>
          </>
        ) : <Link href="/divisioni" className="text-blue-700 underline">{t("division.back_divisions")}</Link>}
      </div>
    </div>
  );
}
