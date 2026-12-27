import { Link } from "wouter";
import Footer from "@/components/footer";

export default function Accessibilita() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <article className="mx-auto max-w-3xl px-4 py-12 md:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-teal-700">Informazioni istituzionali</p>
        <h1 className="mb-6 text-3xl font-bold md:text-4xl">Accessibilità</h1>
        <p className="mb-6 leading-7">CyberAware intende rendere i propri contenuti comprensibili e utilizzabili da persone con esigenze differenti.</p>
        <h2 className="mb-3 text-xl font-bold">Obiettivi di progettazione</h2>
        <ul className="mb-8 list-disc space-y-2 pl-6 leading-7">
          <li>Navigazione da tastiera e indicatori di focus visibili.</li>
          <li>Testi leggibili, contrasto adeguato e struttura dei titoli coerente.</li>
          <li>Layout adattabile a schermi di dimensioni diverse.</li>
          <li>Descrizioni testuali per le immagini informative.</li>
        </ul>
        <h2 className="mb-3 text-xl font-bold">Stato delle verifiche</h2>
        <p className="mb-6 leading-7">Il sito è un progetto dimostrativo. Non è stata ancora attestata la conformità alle linee guida WCAG. Le verifiche manuali e con tecnologie assistive dovranno essere completate prima della pubblicazione definitiva.</p>
        <h2 className="mb-3 text-xl font-bold">Segnalazioni</h2>
        <p className="mb-6 leading-7">Il canale ufficiale per le segnalazioni sarà indicato quando saranno disponibili i recapiti effettivi della società.</p>
        <nav aria-label="Collegamenti istituzionali" className="flex flex-wrap gap-4 text-teal-800 underline">
          <Link href="/">Homepage</Link><Link href="/note-legali">Note legali</Link>
        </nav>
      </article>
      <Footer />
    </div>
  );
}
