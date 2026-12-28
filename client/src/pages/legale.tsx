import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
const dati = {
  ragioneSociale: "Cyber Aware S.r.l. (società fittizia)",
  sede: "Via Esempio 123, 00000 Città Esempio, Italia",
  partitaIva: "00000000000 (segnaposto non valido)",
  email: "contatti@cyberaware.example",
  paese: "Italia (ipotetico)",
};

const contenuti: Record<string, { titolo: string; paragrafi: string[] }> = {
  privacy: {
    titolo: "Privacy Policy",
    paragrafi: [
      "Questa pagina è una bozza dimostrativa, non un'informativa definitiva.",
      "Prima della messa in esercizio, il titolare dovrà descrivere i dati effettivamente trattati, le finalità, le basi giuridiche, i destinatari, i tempi di conservazione e gli eventuali trasferimenti.",
      "Dovranno inoltre essere indicati i diritti degli interessati, le modalità per esercitarli e i contatti effettivi del titolare.",
    ],
  },
  cookie: {
    titolo: "Cookie Policy",
    paragrafi: [
      "Questa pagina è una bozza dimostrativa. L'inventario dei cookie e degli altri strumenti di memorizzazione deve essere verificato sulla versione effettivamente pubblicata.",
      "Prima della pubblicazione definitiva occorre indicare finalità, durata, fornitori e modalità di gestione delle preferenze, nonché predisporre gli eventuali consensi necessari.",
    ],
  },
  note: {
    titolo: "Note legali",
    paragrafi: [
      "Cyber Aware è presentata in questo sito come progetto dimostrativo. I dati societari riportati di seguito sono inventati e non attestano l'esistenza di una società registrata.",
      "Le informazioni legali definitive saranno predisposte dopo la costituzione della società e la verifica dei servizi effettivamente offerti.",
    ],
  },
};

export default function Legale({ tipo }: { tipo: string }) {
  const { t } = useLanguage();
  const paginaKey = tipo === "privacy" ? "privacy" : tipo === "cookie" ? "cookie" : "note";
  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
      <article className="mx-auto max-w-4xl px-5 py-16 md:py-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#007f78]">{t("legal.label")}</p>
        <h1 className="mb-8 text-4xl font-semibold tracking-tight md:text-6xl">{t("legal." + paginaKey + ".title")}</h1>
        <aside className="mb-10 rounded-3xl border border-amber-300 bg-amber-50 p-6 text-amber-950">
          <strong>{t("legal.demo")}</strong> {t("legal.demo.body")}
        </aside>
        {[1, 2, 3].filter((n) => t("legal." + paginaKey + ".p" + n) !== "legal." + paginaKey + ".p" + n).map((n) => <p key={n} className="mb-6 text-lg leading-8 text-[#515154]">{t("legal." + paginaKey + ".p" + n)}</p>)}
        <section className="mb-10 rounded-3xl border border-[#d2d2d7] bg-white p-7 md:p-8">
          <h2 className="text-xl font-semibold tracking-tight">{t("legal.read.title")}</h2>
          <p className="mt-3 text-base leading-8 text-[#515154]">{t("legal.read.body1")}</p>
          <p className="mt-4 text-base leading-8 text-[#515154]">{t("legal.read.body2")}</p>
        </section>
        <h2 className="mb-4 mt-12 text-2xl font-semibold tracking-tight">{t("legal.data.title")}</h2>
        <dl className="space-y-3 rounded-3xl border border-[#d2d2d7] bg-white p-7">
          <div><dt className="font-semibold">{t("legal.data.company")}</dt><dd>{dati.ragioneSociale}</dd></div>
          <div><dt className="font-semibold">{t("legal.data.address")}</dt><dd>{dati.sede}</dd></div>
          <div><dt className="font-semibold">{t("legal.data.vat")}</dt><dd>{dati.partitaIva}</dd></div>
          <div><dt className="font-semibold">{t("legal.data.email")}</dt><dd>{dati.email}</dd></div>
          <div><dt className="font-semibold">{t("legal.data.country")}</dt><dd>{dati.paese}</dd></div>
        </dl>
        <nav aria-label={t("legal.label")} className="mt-10 flex flex-wrap gap-5 rounded-3xl border border-[#d2d2d7] bg-white p-6 font-medium text-[#006b68] underline decoration-[#9accc5] underline-offset-4">
          <Link href="/privacy">{t("legal.privacy")}</Link><Link href="/cookie">{t("legal.cookie")}</Link><Link href="/note-legali">{t("legal.notes")}</Link><Link href="/">{t("access.home")}</Link>
        </nav>
      </article>
    </div>
  );
}
