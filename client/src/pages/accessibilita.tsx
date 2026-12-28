import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
export default function Accessibilita() {
  const { t } = useLanguage();
  return (
    <div className="bg-slate-50 text-slate-900">
      <article className="mx-auto max-w-3xl px-4 py-12 md:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-teal-700">{t("access.eyebrow")}</p>
        <h1 className="mb-6 text-3xl font-bold md:text-4xl">{t("access.title")}</h1>
        <p className="mb-6 leading-7">{t("access.intro")}</p>
        <h2 className="mb-3 text-xl font-bold">{t("access.goals")}</h2>
        <ul className="mb-8 list-disc space-y-2 pl-6 leading-7">
          <li>{t("access.goal1")}</li>
          <li>{t("access.goal2")}</li>
          <li>{t("access.goal3")}</li>
          <li>{t("access.goal4")}</li>
        </ul>
        <h2 className="mb-3 text-xl font-bold">{t("access.navigation")}</h2>
        <p className="mb-4 leading-7">{t("access.navigation.body1")}</p>
        <p className="mb-6 leading-7">{t("access.navigation.body2")}</p>
        <h2 className="mb-3 text-xl font-bold">{t("access.structure")}</h2>
        <p className="mb-4 leading-7">{t("access.structure.body1")}</p>
        <p className="mb-6 leading-7">{t("access.structure.body2")}</p>
        <h2 className="mb-3 text-xl font-bold">{t("access.improve")}</h2>
        <p className="mb-6 leading-7">{t("access.improve.body")}</p>
        <h2 className="mb-3 text-xl font-bold">{t("access.status")}</h2>
        <p className="mb-6 leading-7">{t("access.status.body")}</p>
        <h2 className="mb-3 text-xl font-bold">{t("access.feedback")}</h2>
        <p className="mb-6 leading-7">{t("access.feedback.body")}</p>
        <nav aria-label="Collegamenti istituzionali" className="flex flex-wrap gap-4 text-teal-800 underline">
          <Link href="/">{t("access.home")}</Link><Link href="/note-legali">{t("access.legal")}</Link>
        </nav>
      </article>
    </div>
  );
}
