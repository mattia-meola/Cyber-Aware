import { Link, useRoute } from "wouter";
import { ArrowRight, ArrowLeft, Layers, FileText, GraduationCap, Sparkles } from "lucide-react";

const divisions = [
  { slug: "mosaic", name: "MOSAIC", label: "Intelligence B2B", status: "Piattaforma esistente", color: "#007d78", icon: Layers, description: "La piattaforma B2B dell'ecosistema CyberAware, rivolta alle organizzazioni interessate all'intelligence e alla lettura strutturata delle informazioni." },
  { slug: "civis", name: "CIVIS", label: "Assistenza documentale", status: "Progetto in fase di proposta", color: "#2563eb", icon: FileText, description: "Un progetto di assistenza documentale per aiutare i cittadini a comprendere e organizzare i documenti di uso quotidiano." },
  { slug: "academy", name: "CyberAware Academy", label: "Formazione professionale", status: "In sviluppo", color: "#7c3aed", icon: GraduationCap, description: "La divisione dedicata alla formazione e allo sviluppo delle competenze professionali, con percorsi e contenuti da sviluppare." },
  { slug: "kids", name: "CyberAware Kids", label: "Educazione e gioco", status: "In sviluppo", color: "#b45309", icon: Sparkles, description: "Un progetto educativo che promuove apprendimento, curiosità e consapevolezza attraverso attività ludiche e creative." }
];

export default function Ecosystem() {
  const [matched, params] = useRoute("/divisioni/:slug");
  const current = matched ? divisions.find(d => d.slug === params?.slug) : undefined;
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href={current ? "/divisioni" : "/"} className="inline-flex items-center gap-2 text-slate-200 mb-6 hover:underline"><ArrowLeft size={18}/>{current ? "Tutte le divisioni" : "Home"}</Link>
          <p className="uppercase tracking-widest text-sm font-semibold text-teal-300 mb-3">CyberAware · Ecosistema</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{current?.name ?? (matched ? "Divisione non trovata" : "Le divisioni CyberAware")}</h1>
          <p className="text-lg md:text-xl max-w-3xl text-slate-200">{current?.description ?? (matched ? "La divisione richiesta non è disponibile." : "Quattro divisioni, un'unica identità: intelligence, assistenza documentale e formazione.")}</p>
        </div>
      </section>
      <main className="max-w-6xl mx-auto px-4 py-12">
        {current ? (
          <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 md:p-12">
            <current.icon size={36} color={current.color}/>
            <p className="mt-4 font-semibold" style={{color: current.color}}>{current.label}</p>
            <h2 className="text-2xl font-bold my-3">Il progetto</h2>
            <p className="text-slate-700 max-w-3xl">{current.description}</p>
            <p className="mt-4 text-slate-600">Stato: {current.status}</p>
            <Link href="/divisioni" className="inline-flex gap-2 items-center text-blue-700 mt-6 hover:underline"><ArrowLeft size={18}/> Torna alle divisioni</Link>
          </section>
        ) : !matched ? (
          <div className="grid gap-6 md:grid-cols-2">
            {divisions.map(d => <Link key={d.slug} href={`/divisioni/${d.slug}`} className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:shadow-lg transition-shadow focus-visible:outline focus-visible:outline-2" style={{borderTop: `4px solid ${d.color}`}}>
              <d.icon size={32} color={d.color}/>
              <p className="mt-4 text-sm font-semibold" style={{color:d.color}}>{d.label}</p>
              <h2 className="text-2xl font-bold mt-1">{d.name}</h2>
              <p className="text-slate-600 my-3">{d.description}</p>
              <p className="text-sm text-slate-500">{d.status}</p>
              <span className="inline-flex items-center gap-2 mt-4 font-semibold" style={{color:d.color}}>Scopri la divisione <ArrowRight size={18}/></span>
            </Link>)}
          </div>
        ) : <Link href="/divisioni" className="text-blue-700 underline">Torna alle divisioni</Link>}
      </main>
    </div>
  );
}
