import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Newspaper, Layers, BookOpen } from "lucide-react";

const updates = [
  { title: "Identità e metodo di lavoro", category: "Istituzionale", description: "I principi editoriali e organizzativi che orientano la presentazione del progetto.", href: "/progetto", icon: Layers },
  { title: "Progetti e percorsi educativi", category: "Progetti", description: "Una presentazione del percorso dedicato alla formazione e allo sviluppo delle competenze professionali.", href: "/divisioni/academy", icon: BookOpen }
];

export default function Notizie() {
  const [activeCategory, setActiveCategory] = useState("Tutte");
  const categories = ["Tutte", ...Array.from(new Set(updates.map((item) => item.category)))];
  const visibleUpdates = activeCategory === "Tutte" ? updates : updates.filter((item) => item.category === activeCategory);

  return <main className="min-h-screen bg-slate-50 text-slate-900">
    <section className="bg-gradient-to-br from-[#10243a] to-[#194456] text-white py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <p className="uppercase tracking-widest text-sm font-semibold text-teal-300 mb-3">CyberAware · Editoriale</p>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Notizie e aggiornamenti</h1>
        <p className="text-lg md:text-xl text-slate-200 max-w-3xl">Uno spazio per comunicazioni istituzionali e approfondimenti. Gli aggiornamenti con data di pubblicazione saranno riconoscibili come tali.</p>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="flex items-center gap-3 mb-6"><Newspaper className="text-teal-700"/><h2 className="text-2xl md:text-3xl font-bold">In evidenza</h2></div>
      <p className="text-slate-600 mb-5">Approfondimenti istituzionali. Le notizie datate saranno pubblicate quando disponibili.</p>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtra gli aggiornamenti per categoria">
        {categories.map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)} className={activeCategory === category ? "rounded-full bg-[#10243a] px-4 py-2 text-sm font-semibold text-white" : "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-teal-700 hover:text-teal-800"}>{category}</button>)}
      </div>
      <p className="mb-4 text-sm text-slate-500" aria-live="polite">{visibleUpdates.length} {visibleUpdates.length === 1 ? "contenuto" : "contenuti"}</p>
      <div className="grid gap-6 md:grid-cols-2">
        {visibleUpdates.map(({title, category, description, href, icon: Icon}) => <article key={title} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-[#e6f2f1] p-8 text-teal-800"><Icon size={40} aria-hidden="true"/></div>
          <div className="p-6 md:p-8"><p className="text-sm font-semibold text-teal-700 mb-2">{category}</p><h3 className="text-2xl font-bold mb-3">{title}</h3><p className="text-slate-600 mb-5">{description}</p>
          <Link href={href} className="inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">Approfondisci <ArrowRight size={18}/></Link></div>
        </article>)}
      </div>
      <section className="mt-12 rounded-3xl bg-white p-7 md:p-9">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Dalla redazione</p>
        <h2 className="mt-2 text-2xl font-bold">Uno spazio per seguire l’evoluzione del progetto</h2>
        <p className="mt-4 max-w-3xl leading-7 text-slate-600">Questa sezione raccoglie comunicazioni e approfondimenti sul progetto. Le schede prive di una data o di un riferimento temporale sono presentazioni tematiche, non notizie relative a eventi appena avvenuti.</p>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">Quando saranno disponibili aggiornamenti datati, ciascun contenuto potrà riportare il momento della pubblicazione, l’argomento e un collegamento alla pagina di approfondimento. In questo modo sarà più semplice distinguere le novità dalle informazioni generali.</p>
      </section>
      <div className="mt-12 grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="text-xl font-bold mb-2">Risorse e approfondimenti</h2><p className="text-slate-600 mb-3">Esplora la biblioteca istituzionale.</p><Link href="/risorse" className="inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">Vai alle risorse <ArrowRight size={18}/></Link></div><div className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="text-xl font-bold mb-2">Sei della stampa?</h2><p className="text-slate-600 mb-3">Consulta il punto di riferimento per richieste editoriali e informazioni istituzionali.</p><Link href="/press" className="inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">Apri il Press Center <ArrowRight size={18}/></Link></div></div>
    </section>
  </main>;
}
