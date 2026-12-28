import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Building2, Mail, Newspaper, Image as ImageIcon, FileText } from "lucide-react";

const contactTopics = [1, 2, 3];

export default function PressCenter() {
  const { t } = useLanguage();
  return <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
    <section className="relative overflow-hidden bg-gradient-to-br from-[#10243a] via-[#15384a] to-[#194456] px-4 py-16 text-white md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full border border-teal-300/20"/>
      <div className="relative mx-auto max-w-5xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">{t("press.eyebrow")}</p>
        <h1 className="mb-5 mx-auto max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">{t("press.title")}</h1>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-200 md:text-xl">{t("press.body")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contatti" className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 font-semibold text-[#10243a] transition hover:bg-teal-200">{t("press.contact")} <ArrowRight size={18}/></Link>
          <Link href="/notizie" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-[#17394a]/10">{t("press.news")}</Link>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#006b68]">{t("press.profile")}</p>
          <h2 className="mb-5 text-3xl font-bold tracking-tight md:text-4xl">{t("press.profile.title")}</h2>
          <p className="mb-5 max-w-2xl text-lg leading-relaxed text-[#515154]">{t("press.profile.body1")}</p>
          <p className="max-w-2xl leading-relaxed text-[#515154]">{t("press.profile.body2")}</p>
          <div className="mt-7 flex flex-wrap gap-5">
            <Link href="/progetto" className="inline-flex items-center gap-2 font-semibold text-[#006b68] hover:underline">{t("press.project")} <ArrowRight size={17}/></Link>
          </div>
        </div>
        <aside className="rounded-3xl border border-[#d2d2d7] bg-white p-7 shadow-sm md:p-9">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8e8ed] text-[#006b68]"><Building2 size={25}/></div>
          <h2 className="mb-3 text-xl font-bold">{t("press.info.title")}</h2>
          <p className="mb-6 leading-relaxed text-[#515154]">{t("press.info.body")}</p>
          <Link href="/contatti" className="inline-flex items-center gap-2 rounded-xl bg-[#10243a] px-4 py-3 font-semibold text-white hover:bg-[#194456]">{t("press.contacts")} <Mail size={17}/></Link>
        </aside>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 pb-14 md:pb-16">
      <div className="rounded-3xl border border-[#d2d2d7] bg-white p-7 md:p-9">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#006b68]">{t("press.authors")}</p>
        <h2 className="mb-4 text-2xl font-bold md:text-3xl">{t("press.authors.title")}</h2>
        <p className="max-w-3xl leading-relaxed text-[#515154]">{t("press.authors.body")}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-[#e8e8ed] p-5"><h3 className="font-bold">{t("press.context.title")}</h3><p className="mt-2 text-sm leading-6 text-[#515154]">{t("press.context.body")}</p></div>
          <div className="rounded-2xl bg-[#e8e8ed] p-5"><h3 className="font-bold">{t("press.materials.title")}</h3><p className="mt-2 text-sm leading-6 text-[#515154]">{t("press.materials.body")}</p></div>
        </div>
      </div>
    </section>

    <section className="border-y border-[#d2d2d7] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#006b68]">{t("press.help")}</p>
        <h2 className="mb-8 text-3xl font-bold tracking-tight">{t("press.requests")}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {contactTopics.map((topic) => <article key={topic} className="rounded-2xl border border-[#d2d2d7] bg-[#e8e8ed] p-6">
            {topic === 1 ? <Newspaper className="mb-5 text-[#006b68]" size={27} aria-hidden="true"/> : topic === 2 ? <ImageIcon className="mb-5 text-[#006b68]" size={27} aria-hidden="true"/> : <FileText className="mb-5 text-[#006b68]" size={27} aria-hidden="true"/>}
            <h3 className="mb-2 text-lg font-bold">{t("press.topic" + topic)}</h3>
            <p className="leading-relaxed text-[#515154]">{t("press.topic" + topic + ".body")}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 py-14 md:py-16">
      <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#e8e8ed] p-7 md:flex-row md:items-center md:p-10">
        <div><h2 className="mb-2 text-2xl font-bold text-[#10243a]">{t("press.updates.title")}</h2><p className="max-w-2xl text-[#515154]">{t("press.updates.body")}</p></div>
        <Link href="/notizie" className="inline-flex shrink-0 items-center gap-2 font-semibold text-teal-200 hover:underline">{t("press.updates.link")} <ArrowRight size={18}/></Link>
      </div>
      <p className="mt-6 text-sm text-[#6e6e73]">{t("press.note")}</p>
    </section>
  </div>;
}
