import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Users, Building2, GraduationCap, Compass, FileCheck, BookOpenCheck, Sparkles } from "lucide-react";
import HeroSection from "@/components/hero-section";
const divisions = [
  { icon: Compass, name: "MOSAIC", path: "/divisioni/mosaic", index: 1 },
  { icon: FileCheck, name: "CIVIS", path: "/divisioni/civis", index: 2 },
  { icon: BookOpenCheck, name: "CyberAware Academy", path: "/divisioni/academy", index: 3 },
  { icon: Sparkles, name: "CyberAware Kids", path: "/divisioni/kids", index: 4 },
];
const primary = "inline-flex items-center gap-2 rounded-xl bg-[#10243A] px-5 py-3 font-semibold text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

function NetworkAccent() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 360 240" className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-40" fill="none">
      <g stroke="currentColor" strokeWidth="1.5">
        <path d="M20 50 L120 100 L210 30 L310 90 L250 190 L120 100 L80 220 M210 30 L250 190 M310 90 L350 210" />
      </g>
      {[ [20,50], [120,100], [210,30], [310,90], [250,190], [80,220], [350,210] ].map(([x,y]) => <circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}
    </svg>
  );
}

export default function Home() {
  const { t } = useLanguage();
  const audiences = [
    { icon: Users, title: t("home.audience.citizens"), description: t("home.audience.citizens.body") },
    { icon: Building2, title: t("home.audience.organizations"), description: t("home.audience.organizations.body") },
    { icon: GraduationCap, title: t("home.audience.youth"), description: t("home.audience.youth.body") },
  ];
  return (
    <div className="bg-white font-sans text-slate-900">
      <HeroSection />
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-teal-50"><div className="hidden text-teal-700 md:block"><NetworkAccent /></div><div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-700">{t("home.about")}</p>
        <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">{t("home.about.title")}</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{t("home.about.body")}</p>
        <Link href="/progetto" className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-800 underline">{t("home.project.link")} <ArrowRight size={18}/></Link>
      </div></section>
            <section className="bg-white"><div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">{t("home.ecosystem")}</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">{t("home.ecosystem.title")}</h2>
        <p className="mt-3 max-w-2xl text-slate-600">{t("home.ecosystem.body")}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {divisions.map(d => <article key={d.path} className="flex flex-col group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:p-8">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#267d82] via-[#38D6C0] to-transparent"/><div className="mb-5 flex items-center justify-between"><span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#10243A] text-[#38D6C0]"><d.icon size={26} aria-hidden="true"/></span><span className="text-sm font-semibold uppercase tracking-wider text-teal-700">{t("home.division.label" + d.index)}</span></div>
            <h3 className="mt-2 text-2xl font-bold">{d.name}</h3>
            <p className="mb-5 mt-3 flex-1 leading-7 text-slate-600">{t("home.division.desc" + d.index)}</p>
            <Link href={d.path} className="inline-flex items-center gap-2 self-start font-semibold text-teal-800 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{t("home.division.explore")} {d.name} <ArrowRight size={18}/></Link>
          </article>)}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/divisioni" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 transition-colors hover:border-teal-700 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">{t("home.divisions.all")} <ArrowRight size={18}/></Link>
        </div>
      </div></section>
      <section className="ca-audience-section relative isolate overflow-hidden text-white">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#10283d] via-[#164653] to-[#102f43]" />
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-25"><NetworkAccent /></div>
        <div className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#65e2d0]">{t("home.audience")}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl">{t("home.audience.title")}</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {audiences.map(({icon: Icon,title,description}, index) => <article key={title} className="ca-audience-card group relative min-h-56 overflow-hidden rounded-2xl border p-6 transition duration-300 hover:-translate-y-1">
              <span className="absolute right-5 top-4 text-5xl font-black tracking-tighter text-white/[0.07]">0{index+1}</span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-teal-200/20 bg-teal-300/10 text-[#70e5d5]"><Icon size={25} aria-hidden="true"/></div>
              <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 max-w-sm leading-7 text-slate-200">{description}</p>
            </article>)}
          </div>
        </div>
      </section>
      <section className="bg-[#f0f6f7] px-4 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">{t("home.resources")}</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">{t("home.resources.title")}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {href:"/risorse", title:t("home.resources.library"), description:t("home.resources.library.body")},
              {href:"/progetto", title:t("home.resources.identity"), description:t("home.resources.identity.body")},
              {href:"/press", title:t("home.resources.press"), description:t("home.resources.press.body")}
            ].map(item => <Link key={item.href} href={item.href} className="ca-panel group flex items-center justify-between gap-4 bg-white p-6 transition-shadow hover:shadow-lg">
              <div><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-2 text-slate-600">{item.description}</p></div>
              <ArrowRight className="shrink-0 text-teal-700" aria-hidden="true"/>
            </Link>)}
          </div>
        </div>
      </section>
      <section className="bg-white px-4 py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div><p className="text-sm font-semibold uppercase tracking-widest text-teal-700">{t("home.updates")}</p><h2 className="mt-2 text-2xl font-bold">{t("home.updates.title")}</h2><p className="mt-2 text-slate-600">{t("home.updates.body")}</p></div>
          <Link href="/notizie" className={primary}>{t("home.news.link")} <ArrowRight size={18}/></Link>
        </div>
      </section>
      <section className="bg-gradient-to-r from-[#10243A] to-[#194456] text-white"><div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">{t("home.cta.title")}</h2>
        <p className="mt-3 text-slate-200">{t("home.cta.body")}</p>
        <div className="mt-6 flex flex-wrap gap-4"><Link href="/progetto" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A]">{t("home.cta.project")} <ArrowRight size={18}/></Link><Link href="/contatti" className="inline-flex items-center rounded-xl border border-white/40 px-5 py-3 font-semibold">{t("home.cta.contacts")}</Link></div>
      </div></section>
    </div>
  );
}
