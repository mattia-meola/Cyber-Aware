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
    <div className="bg-slate-50 text-slate-900">
      <article className="mx-auto max-w-3xl px-4 py-12 md:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-teal-700">{t("legal.label")}</p>
        <h1 className="mb-6 text-3xl font-bold md:text-4xl">{t("legal." + paginaKey + ".title")}</h1>
        <aside className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          <strong>{t("legal.demo")}</strong> {t("legal.demo.body")}
        </aside>
        {[1, 2, 3].filter((n) => t("legal." + paginaKey + ".p" + n) !== "legal." + paginaKey + ".p" + n).map((n) => <p key={n} className="mb-5 leading-7">{t("legal." + paginaKey + ".p" + n)}</p>)}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold">{t("legal.read.title")}</h2>
          <p className="mt-2 leading-7 text-slate-600">{t("legal.read.body1")}</p>
          <p className="mt-3 leading-7 text-slate-600">{t("legal.read.body2")}</p>
        </section>
        <h2 className="mb-3 mt-8 text-xl font-bold">{t("legal.data.title")}</h2>
        <dl className="space-y-2 rounded-xl border bg-white p-5">
          <div><dt className="font-semibold">{t("legal.data.company")}</dt><dd>{dati.ragioneSociale}</dd></div>
          <div><dt className="font-semibold">{t("legal.data.address")}</dt><dd>{dati.sede}</dd></div>
          <div><dt className="font-semibold">{t("legal.data.vat")}</dt><dd>{dati.partitaIva}</dd></div>
          <div><dt className="font-semibold">{t("legal.data.email")}</dt><dd>{dati.email}</dd></div>
          <div><dt className="font-semibold">{t("legal.data.country")}</dt><dd>{dati.paese}</dd></div>
        </dl>
        <nav aria-label={t("legal.label")} className="mt-8 flex flex-wrap gap-4 text-teal-800 underline">
          <Link href="/privacy">{t("legal.privacy")}</Link><Link href="/cookie">{t("legal.cookie")}</Link><Link href="/note-legali">{t("legal.notes")}</Link><Link href="/">{t("access.home")}</Link>
        </nav>
      </article>
    </div>
  );
}
