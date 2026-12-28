import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, Mail, MessageCircle, Newspaper, Handshake, Compass, Info } from "lucide-react";


export default function Contatti() {
  const { t } = useLanguage();
  const topics = [
    { icon: Info, number: "01", title: t("contact.topic.info"), text: t("contact.topic.info.body"), href: "/progetto", action: t("contact.topic.info.action") },
    { icon: Handshake, number: "02", title: t("contact.topic.collab"), text: t("contact.topic.collab.body"), href: "/progetto", action: t("contact.topic.collab.action") },
    { icon: Newspaper, number: "03", title: t("contact.topic.press"), text: t("contact.topic.press.body"), href: "/press", action: t("contact.topic.press.action") },
  ];
  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10243A] via-[#15384a] to-[#194456] px-4 py-16 text-white md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10 md:h-[30rem] md:w-[30rem]"/>
        <div aria-hidden="true" className="pointer-events-none absolute -right-5 -top-10 h-56 w-56 rounded-full border border-teal-300/20 md:h-80 md:w-80"/>
        <div className="relative mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#38D6C0]">{t("contact.hero.eyebrow")}</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight md:text-7xl">{t("contact.hero.title")}</h1>
          <p className="mt-6 mx-auto max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">{t("contact.hero.body")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#canali" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A] transition hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{t("contact.hero.choose")} <ArrowRight size={18} aria-hidden="true"/></a>
            <Link href="/press" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-[#17394a]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{t("nav.press")}</Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <section id="canali" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#006b68]">{t("contact.audience.eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{t("contact.audience.title")}</h2>
            <p className="mt-4 leading-7 text-[#515154]">{t("contact.audience.body")}</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {topics.map(({icon: Icon,number,title,text,href,action}) => <article key={number} className="group flex flex-col rounded-2xl border border-[#d2d2d7] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg md:p-7">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8e8ed] text-[#006b68]"><Icon size={24} aria-hidden="true"/></div>
                <span className="text-sm font-semibold tracking-widest text-[#6e6e73]">{number}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 flex-1 leading-7 text-[#515154]">{text}</p>
              <Link href={href} className="mt-6 inline-flex items-center gap-2 font-semibold text-[#006b68] hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">{action} <ArrowRight size={17} aria-hidden="true"/></Link>
            </article>)}
          </div>
        </section>

        <section aria-labelledby="emergenze-demo-title" className="mt-10 overflow-hidden rounded-3xl border-2 border-red-300 bg-red-50 shadow-sm">
          <div className="bg-red-700 px-7 py-5 text-white md:px-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-red-100">{t("contact.emergency.kicker")}</p>
            <h2 id="emergenze-demo-title" className="mt-1 text-2xl font-extrabold tracking-wide md:text-3xl">{t("contact.emergency.title")}</h2>
          </div>
          <div className="grid gap-6 p-7 md:grid-cols-[1fr_auto] md:items-center md:px-9">
            <div>
              <p className="max-w-2xl font-semibold leading-7 text-red-950">{t("contact.emergency.lead")}</p>
              <p className="mt-3 text-sm leading-6 text-red-900">{t("contact.emergency.disclaimer")}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:min-w-[22rem] md:grid-cols-1">
              <div className="rounded-xl border border-red-200 bg-white px-4 py-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-red-700">{t("contact.emergency.email")}</span>
                <span className="mt-1 block break-all font-semibold text-[#1d1d1f]">emergenze@example.com</span>
              </div>
              <div className="rounded-xl border border-red-200 bg-white px-4 py-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-red-700">{t("contact.emergency.phone")}</span>
                <span className="mt-1 block font-semibold text-[#1d1d1f]">+39 000 000 0000</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-3xl bg-[#e8e8ed] p-7 md:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-[#006b68]">{t("contact.prewrite.kicker")}</p>
          <h2 className="mt-2 text-2xl font-bold">{t("contact.prewrite.title")}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-[#515154]">{t("contact.prewrite.body")}</p>
          <ul className="mt-5 grid gap-3 text-sm leading-6 text-[#424245] sm:grid-cols-3">
            <li className="rounded-xl bg-white p-4"><strong className="block">{t("contact.prewrite.context")}</strong>{t("contact.prewrite.context.body")}</li>
            <li className="rounded-xl bg-white p-4"><strong className="block">{t("contact.prewrite.objective")}</strong>{t("contact.prewrite.objective.body")}</li>
            <li className="rounded-xl bg-white p-4"><strong className="block">{t("contact.prewrite.timing")}</strong>{t("contact.prewrite.timing.body")}</li>
          </ul>
          <p className="mt-4 text-sm text-[#6e6e73]">{t("contact.prewrite.note")}</p>
        </section>

        <section className="mt-14 grid gap-8 border-t border-[#d2d2d7] pt-12 md:grid-cols-[1fr_0.85fr] md:pt-16">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10243A] text-[#38D6C0]"><MessageCircle size={24} aria-hidden="true"/></div>
            <h2 className="mt-5 text-2xl font-bold">{t("contact.channels.title")}</h2>
            <p className="mt-3 max-w-xl leading-7 text-[#515154]">{t("contact.channels.body")}</p>
          </div>
          <aside className="rounded-2xl border border-[#f0d99a] bg-[#fff7e6] p-6 md:p-7">
            <div className="flex items-center gap-2 font-bold text-amber-950"><Mail size={19}/> {t("contact.channels.status")}</div>
            <p className="mt-3 text-sm leading-6 text-amber-900">{t("contact.channels.status.body")}</p>
            <p className="mt-3 text-sm leading-6 text-amber-900">{t("contact.channels.warning")}</p>
          </aside>
        </section>

        <section className="mt-14 rounded-3xl bg-[#10243A] p-7 text-white md:mt-20 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#38D6C0]"><Compass size={17} aria-hidden="true"/> {t("contact.cta.kicker")}</div>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">{t("contact.cta.title")}</h2>
            <p className="mt-3 max-w-xl leading-7 text-[#515154]">{t("contact.cta.body")}</p>
          </div>
          <Link href="/progetto" className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A] transition hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:mt-0">{t("nav.project")} <ArrowRight size={18}/></Link>
        </section>
      </div>
    </div>
  );
}
