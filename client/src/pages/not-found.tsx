import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { BookOpen, Home } from "lucide-react";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center bg-[#f5f5f7] px-4 py-20">
      <section className="w-full max-w-2xl rounded-[2rem] border border-[#d2d2d7] bg-white p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,.08)] sm:p-14" aria-labelledby="not-found-title">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#007f78]">{t("404.eyebrow")}</p>
        <h1 id="not-found-title" className="mt-4 text-4xl font-semibold tracking-tight text-[#1d1d1f] sm:text-6xl">{t("404.title")}</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-[#515154]">{t("404.body")}</p>
        <div className="mx-auto mt-9 max-w-lg rounded-3xl border border-[#d2d2d7] bg-[#f5f5f7] p-6 text-left">
          <h2 className="font-semibold text-[#1d1d1f]">{t("404.start")}</h2>
          <p className="mt-3 text-base leading-7 text-[#515154]">{t("404.intro")}</p>
          <nav aria-label={t("404.alternatives")} className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-teal-800 underline">
            <Link href="/progetto">{t("404.project")}</Link>
            <Link href="/notizie">{t("404.news")}</Link>
            <Link href="/contatti">{t("404.contacts")}</Link>
          </nav>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#007f78] px-6 py-3 font-semibold text-white transition hover:bg-[#006b65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><Home size={18}/> {t("404.home")}</Link>
          <Link href="/risorse" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d2d2d7] px-6 py-3 font-semibold text-[#1d1d1f] transition hover:bg-[#f5f5f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><BookOpen size={18}/> {t("404.resources")}</Link>
        </div>
      </section>
    </div>
  );
}
