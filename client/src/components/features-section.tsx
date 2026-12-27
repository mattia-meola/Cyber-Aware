import { Link } from "wouter";
import { ArrowRight, Layers, FileText, GraduationCap, Sparkles } from "lucide-react";

const areas = [
  { slug: "mosaic", title: "MOSAIC", label: "Intelligence B2B", description: "La piattaforma dell'ecosistema dedicata alle organizzazioni e alla lettura strutturata delle informazioni.", icon: Layers, color: "#007d78" },
  { slug: "civis", title: "CIVIS", label: "Assistenza documentale", description: "Un progetto per aiutare i cittadini a comprendere e organizzare i documenti quotidiani.", icon: FileText, color: "#2563eb" },
  { slug: "academy", title: "CyberAware Academy", label: "Formazione professionale", description: "Percorsi e contenuti per lo sviluppo delle competenze professionali.", icon: GraduationCap, color: "#7c3aed" },
  { slug: "kids", title: "CyberAware Kids", label: "Educazione e gioco", description: "Apprendimento, curiosità e consapevolezza attraverso attività ludiche e creative.", icon: Sparkles, color: "#b45309" }
];

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-20 bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Aree di attività</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">Caratteristiche principali</h2>
          <p className="text-lg text-slate-600">Quattro aree complementari, dalla intelligence per le organizzazioni all'educazione e all'assistenza documentale.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map(({slug, title, label, description, icon: Icon, color}) => (
            <Link key={slug} href={`/divisioni/${slug}`} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700">
              <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 mb-5" style={{color}}><Icon size={25}/></span>
              <p className="text-sm font-semibold" style={{color}}>{label}</p>
              <h3 className="text-xl font-bold mt-1 mb-3">{title}</h3>
              <p className="text-slate-600 mb-5">{description}</p>
              <span className="inline-flex items-center gap-2 font-semibold mt-auto" style={{color}}>Scopri la divisione <ArrowRight size={17}/></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
