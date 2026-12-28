import { useState } from "react";
import { Link } from "wouter";
import { BookOpen, ArrowRight, GraduationCap, Layers, FileText } from "lucide-react";

const resources = [
  { title: "CyberAware Academy", type: "Formazione", description: "Presentazione del progetto dedicato allo sviluppo delle competenze professionali.", href: "/divisioni/academy", icon: GraduationCap },
  { title: "CIVIS", type: "Progetto", description: "Presentazione dell’assistenza documentale per i cittadini.", href: "/divisioni/civis", icon: FileText },
  { title: "MOSAIC", type: "Piattaforma", description: "Panoramica della divisione B2B e del suo pubblico di riferimento.", href: "/divisioni/mosaic", icon: Layers }
];

export default function Resources() {
  const [activeType, setActiveType] = useState("Tutte");
  const types = ["Tutte", ...Array.from(new Set(resources.map((item) => item.type)))];
  const visibleResources = activeType === "Tutte" ? resources : resources.filter((item) => item.type === activeType);

  return <main className="min-h-screen bg-slate-50 text-slate-900">
    <section className="bg-gradient-to-br from-[#10243a] to-[#194456] text-white py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <p className="uppercase tracking-widest text-sm font-semibold text-teal-300 mb-3">CyberAware · Biblioteca</p>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Risorse e approfondimenti</h1>
        <p className="text-lg md:text-xl text-slate-200 max-w-3xl">Materiali introduttivi e percorsi per conoscere i progetti dell’ecosistema CyberAware.</p>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <div className="flex items-center gap-3 mb-6"><BookOpen className="text-teal-700"/><h2 className="text-2xl md:text-3xl font-bold">Biblioteca dei progetti</h2></div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filtra le risorse per tipologia">
        {types.map((type) => <button key={type} type="button" aria-pressed={activeType === type} onClick={() => setActiveType(type)} className={activeType === type ? "rounded-full bg-[#10243a] px-4 py-2 text-sm font-semibold text-white" : "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-teal-700 hover:text-teal-800"}>{type}</button>)}
      </div>
      <p className="mb-4 text-sm text-slate-500" aria-live="polite">{visibleResources.length} {visibleResources.length === 1 ? "scheda" : "schede"}</p>
      <div className="grid gap-6 md:grid-cols-3">
        {visibleResources.map(({title,type,description,href,icon: Icon}) => <article key={title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center mb-5"><Icon size={24} aria-hidden="true"/></div>
          <p className="text-sm font-semibold text-teal-700 mb-2">{type}</p><h3 className="text-xl font-bold mb-2">{title}</h3><p className="text-slate-600 mb-5 flex-1">{description}</p>
          <Link href={href} className="inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">Consulta la scheda <ArrowRight size={18}/></Link>
        </article>)}
      </div>
      <p className="text-sm text-slate-600 mt-6">La biblioteca raccoglie schede introduttive; non sono ancora disponibili corsi o download.</p>
      <div className="mt-12 rounded-2xl bg-slate-100 p-6"><h2 className="text-xl font-bold">Come utilizzare questa raccolta</h2><p className="mt-2 max-w-3xl leading-7 text-slate-600">Le schede raccolgono materiali introduttivi e rimandano alle pagine di approfondimento. Prima di fare riferimento a un’iniziativa, verifica sempre la descrizione e lo stato indicato nella relativa pagina: una presentazione non equivale necessariamente a un servizio già disponibile.</p><p className="mt-3 text-sm text-slate-600">Per le comunicazioni istituzionali consulta anche <Link href="/notizie" className="font-semibold text-teal-800 underline">Notizie</Link> e <Link href="/press" className="font-semibold text-teal-800 underline">Press Center</Link>.</p></div>
    </section>
  </main>;
}
