import { Link } from "wouter";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[65vh] w-full flex items-center justify-center bg-slate-50 px-4 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12" aria-labelledby="not-found-title">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Errore 404</p>
        <h1 id="not-found-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Questa pagina non esiste</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600">Il collegamento potrebbe essere errato oppure la pagina potrebbe essere stata spostata.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><Home size={18}/> Torna alla homepage</Link>
          <Link href="/divisioni" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><ArrowLeft size={18}/> Esplora le divisioni</Link>
        </div>
      </section>
    </main>
  );
}
