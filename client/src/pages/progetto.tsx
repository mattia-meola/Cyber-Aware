import { Link } from "wouter";
import { ArrowRight, Compass, HeartHandshake, Lightbulb, Users, Layers3, GraduationCap, FileText, Sparkles } from "lucide-react";
const values = [
  { title: "Chiarezza", text: "Comunicare obiettivi, limiti e stato dei progetti in modo comprensibile." },
  { title: "Accessibilità", text: "Progettare esperienze inclusive, leggibili e semplici da esplorare." },
  { title: "Responsabilità", text: "Distinguere sempre i servizi disponibili dalle idee ancora in sviluppo." },
  { title: "Collaborazione", text: "Favorire il dialogo tra persone, organizzazioni e comunità." },
];

const roadmap = [
  { phase: "Fondamenta", text: "Definizione dell’identità, della struttura editoriale e delle quattro divisioni.", status: "In corso" },
  { phase: "Progettazione", text: "Chiarimento dei perimetri, dei destinatari e delle priorità di ciascun progetto.", status: "Progressivo" },
  { phase: "Sviluppo", text: "Realizzazione graduale delle esperienze e dei servizi approvati.", status: "Pianificato" },
  { phase: "Verifica", text: "Controllo di qualità, accessibilità e chiarezza prima di ogni rilascio.", status: "Continuativo" },
];

const divisions = [
  { name: "MOSAIC", audience: "Organizzazioni e imprese", description: "Area dell’ecosistema orientata al contesto B2B.", href: "/divisioni/mosaic", icon: Layers3 },
  { name: "CIVIS", audience: "Cittadini", description: "Progetto dedicato a informazioni e percorsi di assistenza documentale.", href: "/divisioni/civis", icon: FileText },
  { name: "CyberAware Academy", audience: "Apprendimento e competenze", description: "Percorso dedicato alla formazione e allo sviluppo di competenze.", href: "/divisioni/academy", icon: GraduationCap },
  { name: "CyberAware Kids", audience: "Famiglie e giovani", description: "Area dedicata a contenuti per accompagnare la crescita digitale dei più giovani.", href: "/divisioni/kids", icon: Sparkles },
];

export default function Progetto() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10243A] via-[#15384a] to-[#194456] px-4 py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm text-slate-300 hover:text-white">Home</Link>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#38D6C0]">Il progetto CyberAware</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">Una visione condivisa. Quattro percorsi con identità proprie.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">CyberAware è un ecosistema in evoluzione che raccoglie iniziative rivolte a pubblici differenti. Ogni progetto mantiene il proprio ambito, con una direzione comune basata su chiarezza, accessibilità e responsabilità.</p>\n          <div className="mt-8 flex flex-wrap gap-3"><Link href="/divisioni" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A] hover:bg-teal-200">Esplora le divisioni <ArrowRight size={18}/></Link><Link href="/contatti" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10">Parliamone</Link></div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-14 md:py-20">
        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <Compass className="text-teal-700" size={30}/>
            <h2 className="mt-4 text-2xl font-bold">Missione</h2>
            <p className="mt-3 leading-7 text-slate-600">Rendere più accessibili conoscenze, strumenti e percorsi, creando esperienze comprensibili per persone e organizzazioni con esigenze diverse.</p>
          </div>
          <div>
            <Lightbulb className="text-teal-700" size={30}/>
            <h2 className="mt-4 text-2xl font-bold">Visione</h2>
            <p className="mt-3 leading-7 text-slate-600">Costruire un ecosistema coerente nel quale progetti autonomi possano crescere mantenendo una direzione condivisa e un rapporto trasparente con le proprie comunità.</p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Il nostro approccio</p>
          <h2 className="mt-2 text-3xl font-bold">Crescere con metodo e trasparenza</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">Un ecosistema composto da iniziative diverse richiede una direzione riconoscibile e informazioni aggiornate. Per questo CyberAware presenta ogni percorso attraverso obiettivi, destinatari e stato di avanzamento, evitando di confondere una proposta con un servizio già disponibile.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div><h3 className="font-bold">Ascolto</h3><p className="mt-2 text-sm leading-6 text-slate-600">Raccogliere esigenze e punti di vista aiuta a definire priorità comprensibili e pertinenti.</p></div>
            <div><h3 className="font-bold">Progettazione</h3><p className="mt-2 text-sm leading-6 text-slate-600">Ogni iniziativa viene descritta a partire dal proprio pubblico e dalla funzione che intende svolgere.</p></div>
            <div><h3 className="font-bold">Condivisione</h3><p className="mt-2 text-sm leading-6 text-slate-600">Le informazioni sullo stato dei percorsi accompagnano la loro evoluzione e aiutano a mantenere aspettative corrette.</p></div>
          </div>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">L’ecosistema</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Quattro divisioni, quattro destinatari</h2>
          <p className="mt-3 max-w-3xl text-slate-600">Le divisioni condividono la cornice CyberAware, ma si distinguono per pubblico, finalità e contenuti. Consulta le rispettive schede per maggiori dettagli e per lo stato dichiarato di ciascuna iniziativa.</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {divisions.map(({name,audience,description,href,icon: Icon}, index) => <article key={name} className="rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-800"><Icon size={25} aria-hidden="true"/></div><span className="text-sm font-bold tracking-widest text-slate-400">0{index+1}</span></div>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-teal-700">{audience}</p><h3 className="mt-2 text-xl font-bold">{name}</h3>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
              <Link href={href} className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">Scopri la divisione <ArrowRight size={17}/></Link>
            </article>)}
          </div>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">I nostri principi</p>
          <h2 className="mt-2 text-3xl font-bold">Valori che guidano il progetto</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => <article key={value.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-lg font-bold">{value.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{value.text}</p>
            </article>)}
          </div>
        </section>

        <section className="rounded-3xl bg-slate-50 p-7 md:p-9">
          <div className="flex items-center gap-3"><Users className="text-teal-700" size={28}/><h2 className="text-2xl font-bold">Il team</h2></div>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">La presentazione delle persone e dei rispettivi ruoli sarà pubblicata quando le informazioni saranno confermate. In questa fase non vengono mostrati profili, qualifiche o testimonianze non verificati.</p>
          <span className="mt-5 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">Informazioni in aggiornamento</span>
        </section>

        <section>
          <div className="flex items-center gap-3"><HeartHandshake className="text-teal-700" size={28}/><h2 className="text-2xl font-bold">Collaborazioni e partnership</h2></div>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">CyberAware è aperto al confronto con realtà che condividono attenzione per qualità, accessibilità e impatto positivo. Eventuali collaborazioni saranno indicate qui solo dopo una conferma formale.</p>
          <Link href="/contatti" className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">Contatta il progetto <ArrowRight size={18}/></Link>
        </section>

        <section>
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Evoluzione</p>
          <h2 className="mt-2 text-3xl font-bold">Roadmap del progetto</h2>
          <p className="mt-3 max-w-3xl text-slate-600">Una vista orientativa delle fasi di lavoro. Non rappresenta un calendario vincolante né promette date di rilascio.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {roadmap.map((item, index) => <article key={item.phase} className="rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center justify-between gap-3"><span className="text-sm font-bold text-teal-800">0{index + 1} · {item.phase}</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{item.status}</span></div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </article>)}
          </div>
        </section>

        <section className="border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold">Domande frequenti</h2>
          <div className="mt-5 divide-y divide-slate-200">
            <details className="py-4"><summary className="cursor-pointer font-semibold">CyberAware comprende più progetti?</summary><p className="mt-3 text-sm leading-6 text-slate-600">Sì. L’ecosistema presenta quattro divisioni: MOSAIC, CIVIS, CyberAware Academy e CyberAware Kids.</p></details>
            <details className="py-4"><summary className="cursor-pointer font-semibold">Tutte le divisioni sono già disponibili?</summary><p className="mt-3 text-sm leading-6 text-slate-600">No. Ogni pagina indica lo stato dichiarato della relativa iniziativa. Alcuni contenuti sono dimostrativi e non corrispondono a servizi attivi.</p></details>
            <details className="py-4"><summary className="cursor-pointer font-semibold">Dove posso trovare aggiornamenti?</summary><p className="mt-3 text-sm leading-6 text-slate-600">Le informazioni saranno aggiornate nelle pagine delle divisioni e in questa sezione del progetto.</p></details>
          </div>
        </section>

        <section className="rounded-3xl bg-[#10243A] p-7 text-white md:flex md:items-center md:justify-between md:gap-8 md:p-9">
          <div><h2 className="text-2xl font-bold">Esplora l’ecosistema</h2><p className="mt-2 text-slate-300">Conosci le quattro divisioni e i loro ambiti.</p></div>
          <Link href="/divisioni" className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A] hover:bg-teal-200 md:mt-0">Scopri le divisioni <ArrowRight size={18}/></Link>
        </section>
      </main>
    </div>
  );
}
