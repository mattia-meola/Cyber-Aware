import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { BookOpen, Home } from "lucide-react";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="min-h-[65vh] w-full flex items-center justify-center bg-slate-50 px-4 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12" aria-labelledby="not-found-title">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">{t("404.eyebrow")}</p>
        <h1 id="not-found-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{t("404.title")}</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600">{t("404.body")}</p>
        <div className="mx-auto mt-7 max-w-md rounded-2xl bg-slate-50 p-5 text-left">
          <h2 className="font-semibold text-slate-900">{t("404.start")}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{t("404.intro")}</p>
          <nav aria-label="Percorsi alternativi" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-teal-800 underline">
            <Link href="/progetto">{t("404.project")}</Link>
            <Link href="/notizie">{t("404.news")}</Link>
            <Link href="/contatti">{t("404.contacts")}</Link>
          </nav>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><Home size={18}/> {t("404.home")}</Link>
          <Link href="/risorse" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><BookOpen size={18}/> {t("404.resources")}</Link>
        </div>
      </section>
    </div>
  );
}
