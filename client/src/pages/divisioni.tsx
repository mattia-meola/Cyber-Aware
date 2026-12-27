import { Link, useRoute } from "wouter";
import { ArrowRight, ArrowLeft, Layers, FileText, GraduationCap, Sparkles } from "lucide-react";

const divisions = [
  { slug: "mosaic", audience: "Aziende e organizzazioni", focus: "Intelligence B2B e lettura strutturata delle informazioni.", related: ["academy","civis"], name: "MOSAIC", label: "Intelligence B2B", status: "Piattaforma esistente", color: "#007d78", icon: Layers, description: "La piattaforma B2B dell'ecosistema CyberAware, rivolta alle organizzazioni interessate all'intelligence e alla lettura strutturata delle informazioni." },
  { slug: "civis", audience: "Cittadini", focus: "Comprensione e organizzazione dei documenti di uso quotidiano.", related: ["mosaic","kids"], name: "CIVIS", label: "Assistenza documentale", status: "Progetto in fase di proposta", color: "#2563eb", icon: FileText, description: "Un progetto di assistenza documentale per aiutare i cittadini a comprendere e organizzare i documenti di uso quotidiano." },
  { slug: "academy", audience: "Professionisti e organizzazioni", focus: "Percorsi formativi e sviluppo delle competenze professionali.", related: ["mosaic","kids"], name: "CyberAware Academy", label: "Formazione professionale", status: "In sviluppo", color: "#7c3aed", icon: GraduationCap, description: "La divisione dedicata alla formazione e allo sviluppo delle competenze professionali, con percorsi e contenuti da sviluppare." },
  { slug: "kids", audience: "Bambini e famiglie", focus: "Apprendimento attraverso attività ludiche e creative.", related: ["academy","civis"], name: "CyberAware Kids", label: "Educazione e gioco", status: "In sviluppo", color: "#b45309", icon: Sparkles, description: "Un progetto educativo che promuove apprendimento, curiosità e consapevolezza attraverso attività ludiche e creative." }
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
            <div className="grid gap-4 md:grid-cols-2 mt-6">
              <div className="rounded-xl bg-slate-50 p-5"><h3 className="font-semibold mb-2">A chi si rivolge</h3><p className="text-slate-700">{current.audience}</p></div>
              <div className="rounded-xl bg-slate-50 p-5"><h3 className="font-semibold mb-2">Ambito di attività</h3><p className="text-slate-700">{current.focus}</p></div>
            </div>
            {current.slug === "mosaic" && <div className="mt-8 space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-3">MOSAIC per le organizzazioni</h3>
                <p className="text-slate-700 max-w-3xl">Una presentazione B2B per chi vuole organizzare informazioni e costruire un quadro di riferimento condiviso. MOSAIC è la divisione di intelligence dell’ecosistema CyberAware.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3">Esempi di utilizzo</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["Lettura delle informazioni", "Organizzare materiali e informazioni rilevanti per un’analisi."],
                    ["Condivisione interna", "Preparare un quadro sintetico da discutere con i referenti aziendali."],
                    ["Approfondimento", "Individuare temi e domande da approfondire nel lavoro del team."]
                  ].map(([title, desc]) => <div key={title} className="rounded-xl border border-slate-200 p-5"><h4 className="font-semibold mb-2">{title}</h4><p className="text-slate-600">{desc}</p></div>)}
                </div>
                <p className="text-sm text-slate-500 mt-3">Scenari illustrativi, non un elenco di funzionalità certificate.</p>
              </section>
              <section className="rounded-xl bg-slate-50 p-5">
                <h3 className="text-xl font-bold mb-2">Panoramica del prodotto</h3>
                <p className="text-slate-700">Ambito: intelligence B2B. Destinatari: aziende e organizzazioni. Stato: piattaforma esistente.</p>
              </section>
            </div>}
            {current.slug === "civis" && <div className="mt-8 space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-3">Documenti più comprensibili</h3>
                <p className="text-slate-700 max-w-3xl">CIVIS è un progetto pensato per accompagnare i cittadini nella lettura e nell’organizzazione dei documenti quotidiani. L’obiettivo è rendere le informazioni più accessibili, senza sostituire i canali ufficiali o la consulenza professionale.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-3">Scenari di utilizzo</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["Comunicazioni", "Un cittadino vuole orientarsi tra i contenuti di una comunicazione ricevuta."],
                    ["Scadenze", "Una famiglia desidera organizzare le date indicate nei propri documenti."],
                    ["Archivio personale", "Un utente vuole tenere ordinati i documenti relativi alle proprie pratiche."]
                  ].map(([title, desc]) => <div key={title} className="rounded-xl border border-slate-200 p-5"><h4 className="font-semibold mb-2">{title}</h4><p className="text-slate-600">{desc}</p></div>)}
                </div>
                <p className="text-sm text-slate-500 mt-3">Scenari ipotetici di un progetto in fase di proposta.</p>
              </section>
              <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Demo · dati simulati</p>
                <h3 className="text-xl font-bold mt-2 mb-4">Archivio dimostrativo</h3>
                <div className="space-y-3">
                  {[
                    ["Comunicazione di esempio", "Documento illustrativo"],
                    ["Promemoria pratica", "Scadenza simulata: 15 giugno"],
                    ["Modulo dimostrativo", "Bozza di esempio"]
                  ].map(([title, desc]) => <div key={title} className="rounded-xl bg-white border border-blue-100 p-4 flex items-center gap-3"><FileText size={22} className="text-blue-700 shrink-0"/><div><p className="font-semibold">{title}</p><p className="text-sm text-slate-600">{desc}</p></div></div>)}
                </div>
                <p className="text-sm text-slate-600 mt-4">Rappresentazione grafica non interattiva; nessun documento reale.</p>
              </section>
              <section className="rounded-xl bg-slate-50 p-5">
                <h3 className="text-xl font-bold mb-2">Contatti di progetto</h3>
                <p className="text-slate-700">Contatto provvisorio: civis@example.com (segnaposto non operativo).</p>
              </section>
            </div>}
            <p className="mt-6 font-semibold" style={{color: current.color}}>Stato: {current.status}</p>
            <h3 className="text-xl font-bold mt-8 mb-3">Esplora anche</h3>
            <div className="flex flex-wrap gap-3">
              {divisions.filter(d => current.related.includes(d.slug)).map(d => <Link key={d.slug} href={`/divisioni/${d.slug}`} className="rounded-xl border border-slate-200 px-4 py-2 font-semibold hover:bg-slate-50" style={{color:d.color}}>{d.name} →</Link>)}
            </div>
            <Link href="/divisioni" className="inline-flex gap-2 items-center text-blue-700 mt-6 hover:underline"><ArrowLeft size={18}/> Torna alle divisioni</Link>
          </section>
        ) : !matched ? (
          <div className="grid gap-6 md:grid-cols-2">
            {divisions.map(d => <Link key={d.slug} href={`/divisioni/${d.slug}`} className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:shadow-lg transition-shadow focus-visible:outline focus-visible:outline-2" style={{borderTop: `4px solid ${d.color}`}}>
              <div className="flex items-center justify-between gap-2"><d.icon size={32} color={d.color}/><span className="text-xs font-semibold rounded-full bg-slate-100 px-3 py-1 text-slate-700">{d.status}</span></div>
              <p className="mt-4 text-sm font-semibold" style={{color:d.color}}>{d.label}</p>
              <h2 className="text-2xl font-bold mt-1">{d.name}</h2>
              <p className="text-slate-600 my-3">{d.description}</p>
              <p className="text-sm text-slate-600">Destinatari: {d.audience}</p>
              <span className="inline-flex items-center gap-2 mt-4 font-semibold" style={{color:d.color}}>Scopri la divisione <ArrowRight size={18}/></span>
            </Link>)}
          </div>
        ) : <Link href="/divisioni" className="text-blue-700 underline">Torna alle divisioni</Link>}
      </main>
    </div>
  );
}
