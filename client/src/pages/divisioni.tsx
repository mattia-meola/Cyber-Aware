import DivisionArtwork from "@/components/division-artwork";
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
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10243a] to-[#194456] text-white py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div><Link href={current ? "/divisioni" : "/"} className="inline-flex items-center gap-2 text-slate-200 mb-6 hover:underline"><ArrowLeft size={18}/>{current ? "Tutte le divisioni" : "Home"}</Link>
          <p className="uppercase tracking-[0.2em] text-xs md:text-sm font-semibold text-teal-300 mb-4">CyberAware · Ecosistema</p>
          {current && <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-100 mb-4"><span className="h-2 w-2 rounded-full" style={{backgroundColor: current.color}} aria-hidden="true"/>{current.label}</div>}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">{current?.name ?? (matched ? "Divisione non trovata" : "Le divisioni CyberAware")}</h1>
          <p className="text-lg md:text-xl leading-relaxed max-w-3xl text-slate-200">{current?.description ?? (matched ? "La divisione richiesta non è disponibile." : "Quattro progetti, quattro pubblici, un ecosistema che mette al centro conoscenza, accessibilità e crescita.")}</p>
          {current && <div className="mt-7 flex flex-wrap gap-2"><span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100">Destinatari: {current.audience}</span><span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100">Stato: {current.status}</span></div>}</div>
          {current && <div className="flex justify-center"><DivisionArtwork slug={current.slug as "mosaic" | "civis" | "academy" | "kids"}/></div>}
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 py-12">
        {current ? (
          <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{backgroundColor: current.color + "14"}}><current.icon size={26} color={current.color}/></span><div><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Scheda divisione</p><p className="font-semibold" style={{color: current.color}}>{current.label}</p></div></div>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">{current.status}</span>
            </div>
            <h2 className="text-2xl font-bold mt-7 mb-3">Il progetto</h2>
            <p className="text-slate-700 leading-relaxed max-w-3xl">{current.description}</p>
            <div className="grid gap-4 md:grid-cols-2 mt-7">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">A chi si rivolge</p><p className="font-semibold text-slate-800">{current.audience}</p></div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Ambito di attività</p><p className="font-semibold text-slate-800">{current.focus}</p></div>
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
                <h3 className="text-xl font-bold mb-2">Stato del progetto</h3>
                <p className="text-slate-700">CIVIS è in fase di proposta. Perimetro, modalità di accesso e canali ufficiali saranno definiti prima di un eventuale rilascio.</p>
              </section>
            </div>}
            {current.slug === "academy" && <div className="mt-8 space-y-8">
              <section className="rounded-2xl bg-violet-50 border border-violet-100 p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-violet-700">CyberAware Academy · Formazione</p>
                <h3 className="text-2xl font-bold mt-2 mb-3">Imparare oggi. Essere pronti domani.</h3>
                <p className="text-slate-700 max-w-3xl">Uno spazio dedicato alla crescita professionale, con percorsi didattici organizzati per livello, obiettivi e destinatari. Il catalogo qui sotto è una proposta dimostrativa: i corsi non sono ancora disponibili.</p>
              </section>
              <section>
                <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                  <div><p className="text-xs font-bold uppercase tracking-widest text-violet-700">Catalogo dimostrativo</p><h3 className="text-xl font-bold mt-1">Percorsi formativi</h3></div>
                  <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-semibold">Demo · contenuti simulati</span>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    {name:"Digital Foundations",level:"Base",duration:"4 moduli · durata indicativa 4 ore",desc:"Un percorso introduttivo per consolidare le competenze digitali essenziali."},
                    {name:"Professional Growth",level:"Intermedio",duration:"6 moduli · durata indicativa 8 ore",desc:"Attività e contenuti pensati per accompagnare la crescita professionale."},
                    {name:"Leadership & Innovation",level:"Avanzato",duration:"5 moduli · durata indicativa 6 ore",desc:"Un itinerario dimostrativo su organizzazione, collaborazione e innovazione."},
                    {name:"Digital Skills for Teams",level:"Aziendale",duration:"Percorso personalizzabile · esempio",desc:"Una proposta formativa per gruppi di lavoro e organizzazioni."}
                  ].map(course => <article key={course.name} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between gap-2"><span className="text-xs font-semibold uppercase tracking-wide text-violet-700">{course.level}</span><GraduationCap size={20} className="text-violet-600"/></div>
                    <h4 className="font-bold text-lg mt-3">{course.name}</h4>
                    <p className="text-slate-600 mt-2">{course.desc}</p>
                    <p className="text-sm text-slate-500 mt-4">{course.duration}</p>
                  </article>)}
                </div>
                <p className="text-sm text-slate-500 mt-3">Titoli, livelli, moduli e durate sono inventati a scopo di presentazione e saranno aggiornati durante lo sviluppo dell'offerta formativa.</p>
              </section>
              <section>
                <h3 className="text-xl font-bold mb-4">Come immaginiamo l'esperienza</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["01","Scegli il percorso","Individua il percorso più adatto ai tuoi obiettivi."],
                    ["02","Segui le attività","Accedi a moduli, materiali e attività didattiche."],
                    ["03","Monitora i progressi","Tieni traccia delle attività completate e dei traguardi raggiunti."]
                  ].map(([number,title,desc]) => <div key={number} className="rounded-xl bg-slate-50 p-5"><span className="text-sm font-bold text-violet-700">{number}</span><h4 className="font-semibold mt-2 mb-1">{title}</h4><p className="text-slate-600 text-sm">{desc}</p></div>)}
                </div>
                <p className="text-sm text-slate-500 mt-3">Questa sezione descrive un'esperienza prevista e non rappresenta funzionalità già operative.</p>
              </section>
              <section className="rounded-2xl border border-slate-200 p-6">
                <h3 className="text-xl font-bold mb-2">Un progetto in evoluzione</h3>
                <p className="text-slate-700">CyberAware Academy è in fase di sviluppo. Programmi, docenti, calendario e modalità di iscrizione saranno definiti in una fase successiva.</p>
                <p className="text-sm text-slate-500 mt-3">Profili docenti, testimonianze e risultati non sono pubblicati finché non saranno disponibili informazioni verificate.</p>
              </section>
              <section className="rounded-2xl bg-slate-950 text-white p-6 md:p-8">
                <p className="text-xs uppercase tracking-widest text-violet-300 font-bold">CyberAware Academy</p>
                <h3 className="text-2xl font-bold mt-2">La formazione prende forma.</h3>
                <p className="text-slate-300 mt-2 max-w-2xl">Stiamo progettando un'offerta formativa pensata per persone, professionisti e organizzazioni.</p>
                <span className="inline-flex mt-5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">Progetto in sviluppo</span>
              </section>
            </div>}
            {current.slug === "kids" && <div className="mt-8 space-y-8">
              <section className="rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-800">CyberAware Kids · Imparare giocando</p>
                <h3 className="text-3xl font-extrabold mt-3 mb-3 text-slate-900">Piccole idee. Grandi scoperte.</h3>
                <p className="text-slate-700 max-w-3xl">Uno spazio pensato per bambine e bambini, dove curiosità, creatività e apprendimento si incontrano attraverso attività semplici e coinvolgenti.</p>
                <span className="inline-flex mt-5 rounded-full bg-white/80 border border-amber-200 px-4 py-2 text-sm font-semibold text-amber-900">Per bambini e famiglie</span>
              </section>
              <section>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Attività dimostrative</p>
                <h3 className="text-xl font-bold mt-1 mb-4">Scopri, crea, mettiti alla prova</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    {emoji:"🧩",title:"Sfide di logica",desc:"Piccoli enigmi e giochi di ragionamento da affrontare con calma e curiosità.",tag:"Ragionamento"},
                    {emoji:"🎨",title:"Laboratorio creativo",desc:"Attività per inventare storie, dare forma alle idee e sperimentare.",tag:"Creatività"},
                    {emoji:"🌱",title:"Imparare insieme",desc:"Percorsi e giochi da condividere con compagni, genitori e insegnanti.",tag:"Collaborazione"}
                  ].map(activity => <article key={activity.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <span className="text-3xl" aria-hidden="true">{activity.emoji}</span>
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-700 mt-4">{activity.tag}</p>
                    <h4 className="text-lg font-bold mt-1">{activity.title}</h4>
                    <p className="text-slate-600 mt-2">{activity.desc}</p>
                  </article>)}
                </div>
                <p className="text-sm text-slate-500 mt-3">Le attività sono proposte illustrative: non sono ancora disponibili giochi o contenuti interattivi.</p>
              </section>
              <section className="rounded-2xl bg-white border border-slate-200 p-6">
                <h3 className="text-xl font-bold mb-4">Un percorso semplice e divertente</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ["01","Esplora","Scegli un'attività e scopri la sfida."],
                    ["02","Sperimenta","Prova, sbaglia, cambia idea e riprova."],
                    ["03","Condividi","Racconta ciò che hai scoperto con gli altri."]
                  ].map(([number,title,desc]) => <div key={number} className="rounded-xl bg-amber-50 p-5"><span className="text-sm font-extrabold text-amber-800">{number}</span><h4 className="font-bold mt-2">{title}</h4><p className="text-sm text-slate-600 mt-1">{desc}</p></div>)}
                </div>
              </section>
              <section className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
                <h3 className="text-xl font-bold mb-2">Pensato anche per le famiglie</h3>
                <p className="text-slate-700">CyberAware Kids vuole offrire spunti che possano essere condivisi in famiglia e in contesti educativi. Età consigliate, materiali e modalità di partecipazione saranno definiti durante lo sviluppo.</p>
              </section>
              <section className="rounded-3xl bg-slate-900 text-white p-6 md:p-8">
                <p className="text-xs uppercase tracking-widest text-amber-300 font-bold">CyberAware Kids</p>
                <h3 className="text-2xl font-extrabold mt-2">La curiosità è il primo passo.</h3>
                <p className="text-slate-300 mt-2 max-w-2xl">Stiamo progettando un ambiente educativo dove imparare possa essere un'esperienza positiva, creativa e condivisa.</p>
                <span className="inline-flex mt-5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">Progetto in sviluppo</span>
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
          <>
            <section className="mb-10 rounded-3xl border border-slate-200 bg-white p-7 md:p-9 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Un ecosistema, quattro percorsi</p>
              <h2 className="text-2xl md:text-3xl font-bold mt-2">Soluzioni con identità diverse, unite da una visione comune.</h2>
              <p className="text-slate-600 mt-3 max-w-3xl">CyberAware riunisce progetti rivolti a organizzazioni, cittadini, professionisti, bambini e famiglie. Ogni divisione ha un proprio ambito e un diverso stato di sviluppo: esplora le schede per conoscerne obiettivi e destinatari.</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-7">
                {[
                  {label:"MOSAIC",sub:"Organizzazioni",color:"#007d78"},
                  {label:"CIVIS",sub:"Cittadini",color:"#2563eb"},
                  {label:"ACADEMY",sub:"Professionisti",color:"#7c3aed"},
                  {label:"KIDS",sub:"Bambini e famiglie",color:"#b45309"}
                ].map(item => <div key={item.label} className="rounded-xl bg-slate-50 p-4 border-l-4" style={{borderColor:item.color}}>
                  <p className="font-bold" style={{color:item.color}}>{item.label}</p>
                  <p className="text-sm text-slate-600 mt-1">{item.sub}</p>
                </div>)}
              </div>
            </section>
            <div className="grid gap-6 md:grid-cols-2">
            {divisions.map(d => <Link key={d.slug} href={`/divisioni/${d.slug}`} className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:shadow-lg transition-shadow focus-visible:outline focus-visible:outline-2" style={{borderTop: `4px solid ${d.color}`}}>
              <div className="mb-4 flex justify-center rounded-2xl bg-[#10243a] p-3"><DivisionArtwork slug={d.slug as "mosaic" | "civis" | "academy" | "kids"}/></div><div className="flex items-center justify-between gap-2"><d.icon size={32} color={d.color}/><span className="text-xs font-semibold rounded-full bg-slate-100 px-3 py-1 text-slate-700">{d.status}</span></div>
              <p className="mt-4 text-sm font-semibold" style={{color:d.color}}>{d.label}</p>
              <h2 className="text-2xl font-bold mt-1">{d.name}</h2>
              <p className="text-slate-600 my-3">{d.description}</p>
              <p className="text-sm text-slate-600">Destinatari: {d.audience}</p>
              <span className="inline-flex items-center gap-2 mt-4 font-semibold" style={{color:d.color}}>Scopri la divisione <ArrowRight size={18}/></span>
            </Link>)}
            </div>
          </>
        ) : <Link href="/divisioni" className="text-blue-700 underline">Torna alle divisioni</Link>}
      </div>
    </div>
  );
}
