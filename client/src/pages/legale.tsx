import { Link } from "wouter";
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
  const pagina = contenuti[tipo] || contenuti.note;
  return (
    <div className="bg-slate-50 text-slate-900">
      <article className="mx-auto max-w-3xl px-4 py-12 md:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-teal-700">Informazioni legali</p>
        <h1 className="mb-6 text-3xl font-bold md:text-4xl">{pagina.titolo}</h1>
        <aside className="mb-8 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          <strong>Pagina dimostrativa — dati fittizi.</strong> Questa pagina non costituisce un documento legale definitivo.
        </aside>
        {pagina.paragrafi.map((p) => <p key={p} className="mb-5 leading-7">{p}</p>)}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold">Come leggere questa pagina</h2>
          <p className="mt-2 leading-7 text-slate-600">I testi hanno finalità esclusivamente illustrative e mostrano la struttura delle informazioni che potranno essere pubblicate in futuro. Non descrivono necessariamente processi, strumenti o trattamenti già attivi.</p>
          <p className="mt-3 leading-7 text-slate-600">Prima di utilizzare queste pagine come documentazione ufficiale, ogni informazione dovrà essere completata, verificata e approvata sulla base dell’organizzazione e delle attività effettivamente esistenti.</p>
        </section>
        <h2 className="mb-3 mt-8 text-xl font-bold">Dati societari di esempio</h2>
        <dl className="space-y-2 rounded-xl border bg-white p-5">
          <div><dt className="font-semibold">Ragione sociale</dt><dd>{dati.ragioneSociale}</dd></div>
          <div><dt className="font-semibold">Sede legale</dt><dd>{dati.sede}</dd></div>
          <div><dt className="font-semibold">Partita IVA</dt><dd>{dati.partitaIva}</dd></div>
          <div><dt className="font-semibold">Email</dt><dd>{dati.email}</dd></div>
          <div><dt className="font-semibold">Paese</dt><dd>{dati.paese}</dd></div>
        </dl>
        <nav aria-label="Pagine legali" className="mt-8 flex flex-wrap gap-4 text-teal-800 underline">
          <Link href="/privacy">Privacy</Link><Link href="/cookie">Cookie</Link><Link href="/note-legali">Note legali</Link><Link href="/">Homepage</Link>
        </nav>
      </article>
    </div>
  );
}
