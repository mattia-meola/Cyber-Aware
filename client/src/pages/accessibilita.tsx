import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
export default function Accessibilita() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      <article className="mx-auto max-w-4xl px-5 py-16 md:py-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#007f78]">{t("access.eyebrow")}</p>
        <h1 className="mb-8 text-4xl font-semibold tracking-tight md:text-6xl">{t("access.title")}</h1>
        <p className="mb-8 text-lg leading-8 text-[#515154]">{t("access.intro")}</p>
        <h2 className="mb-4 mt-12 text-2xl font-semibold tracking-tight">{t("access.goals")}</h2>
        <ul className="mb-10 list-disc space-y-3 pl-6 text-base leading-8 text-[#515154]">
          <li>{t("access.goal1")}</li>
          <li>{t("access.goal2")}</li>
          <li>{t("access.goal3")}</li>
          <li>{t("access.goal4")}</li>
        </ul>
        <h2 className="mb-4 mt-12 text-2xl font-semibold tracking-tight">{t("access.navigation")}</h2>
        <p className="mb-5 text-base leading-8 text-[#515154]">{t("access.navigation.body1")}</p>
        <p className="mb-8 text-lg leading-8 text-[#515154]">{t("access.navigation.body2")}</p>
        <h2 className="mb-4 mt-12 text-2xl font-semibold tracking-tight">{t("access.structure")}</h2>
        <p className="mb-5 text-base leading-8 text-[#515154]">{t("access.structure.body1")}</p>
        <p className="mb-8 text-lg leading-8 text-[#515154]">{t("access.structure.body2")}</p>
        <h2 className="mb-4 mt-12 text-2xl font-semibold tracking-tight">{t("access.improve")}</h2>
        <p className="mb-8 text-lg leading-8 text-[#515154]">{t("access.improve.body")}</p>
        <h2 className="mb-4 mt-12 text-2xl font-semibold tracking-tight">{t("access.status")}</h2>
        <p className="mb-8 text-lg leading-8 text-[#515154]">{t("access.status.body")}</p>
        <h2 className="mb-4 mt-12 text-2xl font-semibold tracking-tight">{t("access.feedback")}</h2>
        <p className="mb-8 text-lg leading-8 text-[#515154]">{t("access.feedback.body")}</p>
        <nav aria-label={t("footer.explore")} className="flex flex-wrap gap-5 rounded-3xl border border-[#d2d2d7] bg-white p-6 font-medium text-[#006b68] underline decoration-[#9accc5] underline-offset-4">
          <Link href="/">{t("access.home")}</Link><Link href="/note-legali">{t("access.legal")}</Link>
        </nav>
      </article>
    </div>
  );
}
