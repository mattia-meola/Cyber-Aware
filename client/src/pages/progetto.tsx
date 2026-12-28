import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Compass, HeartHandshake, Lightbulb, Users, Layers3, GraduationCap, FileText, Sparkles } from "lucide-react";
const values = [1, 2, 3, 4];

const roadmap = [
  { phase: "Fondamenta", text: "Definizione dell’identità, della struttura editoriale e delle quattro divisioni.", status: "In corso" },
  { phase: "{t("project.approach.design")}", text: "Chiarimento dei perimetri, dei destinatari e delle priorità di ciascun progetto.", status: "Progressivo" },
  { phase: "Sviluppo", text: "Realizzazione graduale delle esperienze e dei servizi approvati.", status: "Pianificato" },
  { phase: "Verifica", text: "Controllo di qualità, accessibilità e chiarezza prima di ogni rilascio.", status: "Continuativo" },
];

const divisions = [
  { name: "MOSAIC", index: 1, href: "/divisioni/mosaic", icon: Layers3 },
  { name: "CIVIS", index: 2, href: "/divisioni/civis", icon: FileText },
  { name: "CyberAware Academy", index: 3, href: "/divisioni/academy", icon: GraduationCap },
  { name: "CyberAware Kids", index: 4, href: "/divisioni/kids", icon: Sparkles },
];

export default function Progetto() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10243A] via-[#15384a] to-[#194456] px-4 py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm text-slate-300 hover:text-white">Home</Link>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#38D6C0]">{t("project.hero.eyebrow")}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">{t("project.hero.title")}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{t("project.hero.body")}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/contatti" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10">{t("project.hero.cta")}</Link></div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 md:py-20">
        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <Compass className="text-teal-700" size={30}/>
            <h2 className="mt-4 text-2xl font-bold">{t("project.mission")}</h2>
            <p className="mt-3 leading-7 text-slate-600">{t("project.mission.body")}</p>
          </div>
          <div>
            <Lightbulb className="text-teal-700" size={30}/>
            <h2 className="mt-4 text-2xl font-bold">{t("project.vision")}</h2>
            <p className="mt-3 leading-7 text-slate-600">{t("project.vision.body")}</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">{t("project.approach.eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-bold">{t("project.approach.title")}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">{t("project.approach.body")}</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div><h3 className="font-bold">{t("project.approach.listen")}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{t("project.approach.listen.body")}</p></div>
            <div><h3 className="font-bold">{t("project.approach.design")}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{t("project.approach.design.body")}</p></div>
            <div><h3 className="font-bold">{t("project.approach.share")}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{t("project.approach.share.body")}</p></div>
          </div>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">{t("project.ecosystem.eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{t("project.ecosystem.title")}</h2>
          <p className="mt-3 max-w-3xl text-slate-600">{t("project.ecosystem.body")}</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {divisions.map(({name,index: itemIndex,href,icon: Icon}, index) => <article key={name} className="rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-800"><Icon size={25} aria-hidden="true"/></div><span className="text-sm font-bold tracking-widest text-slate-400">0{index+1}</span></div>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-teal-700">{t(`project.division.audience${itemIndex}`)}</p><h3 className="mt-2 text-xl font-bold">{name}</h3>
              <p className="mt-3 leading-7 text-slate-600">{t(`project.division.desc${itemIndex}`)}</p>
              <Link href={href} className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">{t("project.division.link")} <ArrowRight size={17}/></Link>
            </article>)}
          </div>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">{t("project.values.eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-bold">{t("project.values.title")}</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => <article key={value} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-lg font-bold">{t(`project.value${value}`)}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{t(`project.value${value}.body`)}</p>
            </article>)}
          </div>
        </section>

        <section className="rounded-3xl bg-slate-50 p-7 md:p-9">
          <div className="flex items-center gap-3"><Users className="text-teal-700" size={28}/><h2 className="text-2xl font-bold">{t("project.team.title")}</h2></div>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">{t("project.team.body")}</p>
          <span className="mt-5 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">{t("project.team.status")}</span>
        </section>

        <section>
          <div className="flex items-center gap-3"><HeartHandshake className="text-teal-700" size={28}/><h2 className="text-2xl font-bold">{t("project.collab.title")}</h2></div>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">{t("project.collab.body")}</p>
          <Link href="/contatti" className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">{t("project.collab.link")} <ArrowRight size={18}/></Link>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">{t("project.roadmap.eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-bold">{t("project.roadmap.title")}</h2>
          <p className="mt-3 max-w-3xl text-slate-600">{t("project.roadmap.body")}</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {roadmap.map((item, index) => <article key={item.phase} className="rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center justify-between gap-3"><span className="text-sm font-bold text-teal-800">0{index + 1} · {t(`project.phase${item.phase}`)}</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{t(`project.status${item.status}`)}</span></div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{t(`project.phase${item.phase}.body`)}</p>
            </article>)}
          </div>
        </section>

        <section className="border-t border-slate-200 pt-10">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">{t("project.faq.eyebrow")}</p>
          <h2 className="mt-2 text-2xl font-bold">{t("project.faq.title")}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{t("project.faq.body")}</p>
          <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
            <details className="py-4"><summary className="cursor-pointer font-semibold">{t("project.faq.q1")}</summary><p className="mt-3 text-sm leading-6 text-slate-600">{t("project.faq.a1")}</p></details>
            <details className="py-4"><summary className="cursor-pointer font-semibold">{t("project.faq.q2")}</summary><p className="mt-3 text-sm leading-6 text-slate-600">{t("project.faq.a2")}</p></details>
            <details className="py-4"><summary className="cursor-pointer font-semibold">{t("project.faq.q3")}</summary><p className="mt-3 text-sm leading-6 text-slate-600">{t("project.faq.a3")}</p></details>
            <details className="py-4"><summary className="cursor-pointer font-semibold">{t("project.faq.q4")}</summary><p className="mt-3 text-sm leading-6 text-slate-600">{t("project.faq.a4")}</p></details>
            <details className="py-4"><summary className="cursor-pointer font-semibold">{t("project.faq.q5")}</summary><p className="mt-3 text-sm leading-6 text-slate-600">{t("project.faq.a5")}</p></details>
            <details className="py-4"><summary className="cursor-pointer font-semibold">{t("project.faq.q6")}</summary><p className="mt-3 text-sm leading-6 text-slate-600">{t("project.faq.a6")}</p></details>
            <details className="py-4"><summary className="cursor-pointer font-semibold">{t("project.faq.q7")}</summary><p className="mt-3 text-sm leading-6 text-slate-600">{t("project.faq.a7")}</p></details>
          </div>
        </section>

        <section className="rounded-3xl bg-[#10243A] p-7 text-white md:flex md:items-center md:justify-between md:gap-8 md:p-9">
          <div><h2 className="text-2xl font-bold">{t("project.cta.title")}</h2><p className="mt-2 text-slate-300">{t("project.cta.body")}</p></div>
          <Link href="/contatti" className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A] hover:bg-teal-200 md:mt-0">{t("project.cta.link")} <ArrowRight size={18}/></Link>
        </section>
      </div>
    </div>
  );
}
