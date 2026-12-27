import { Link } from "wouter";
import { ArrowRight, Building2, Mail, Newspaper, Image as ImageIcon, FileText } from "lucide-react";

const contactTopics = [
  { icon: Newspaper, title: "Richieste editoriali", text: "Per proposte di intervista, approfondimenti e richieste di chiarimento sui contenuti pubblicati." },
  { icon: ImageIcon, title: "Materiali e identità visiva", text: "Per richieste relative all’utilizzo del nome e degli elementi visivi CyberAware." },
  { icon: FileText, title: "Informazioni istituzionali", text: "Per informazioni generali sul progetto, sulle divisioni e sulle rispettive attività." }
];

export default function PressCenter() {
  return <main className="min-h-screen bg-slate-50 text-slate-900">
    <section className="relative overflow-hidden bg-gradient-to-br from-[#10243a] via-[#15384a] to-[#194456] px-4 py-16 text-white md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full border border-teal-300/20"/>
      <div className="relative mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">CyberAware · Media relations</p>
        <h1 className="mb-5 max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">Press Center</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-200 md:text-xl">Il punto di riferimento per giornalisti, redazioni e interlocutori che desiderano conoscere il progetto e richiedere informazioni istituzionali.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contatti" className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 font-semibold text-[#10243a] transition hover:bg-teal-200">Contatta il team <ArrowRight size={18}/></Link>
          <Link href="/notizie" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-white/10">Consulta le notizie</Link>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-teal-700">Profilo istituzionale</p>
          <h2 className="mb-5 text-3xl font-bold tracking-tight md:text-4xl">Un ecosistema, più percorsi</h2>
          <p className="mb-5 max-w-2xl text-lg leading-relaxed text-slate-600">CyberAware riunisce progetti con identità e destinatari differenti, accomunati da un interesse per la consapevolezza digitale, la formazione e lo sviluppo di servizi.</p>
          <p className="max-w-2xl leading-relaxed text-slate-600">Per una panoramica delle iniziative e dei rispettivi ambiti, è possibile consultare la presentazione del progetto e le schede delle divisioni.</p>
          <div className="mt-7 flex flex-wrap gap-5">
            <Link href="/progetto" className="inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">Il progetto <ArrowRight size={17}/></Link>
            <Link href="/divisioni" className="inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline">Le divisioni <ArrowRight size={17}/></Link>
          </div>
        </div>
        <aside className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-9">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-800"><Building2 size={25}/></div>
          <h2 className="mb-3 text-xl font-bold">Informazioni per la stampa</h2>
          <p className="mb-6 leading-relaxed text-slate-600">Le richieste vengono gestite attraverso il canale generale di contatto. Indica la testata o l’organizzazione di riferimento, l’argomento e le eventuali scadenze editoriali.</p>
          <Link href="/contatti" className="inline-flex items-center gap-2 rounded-xl bg-[#10243a] px-4 py-3 font-semibold text-white hover:bg-[#194456]">Invia una richiesta <Mail size={17}/></Link>
        </aside>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 pb-14 md:pb-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-teal-700">Per redazioni e autori</p>
        <h2 className="mb-4 text-2xl font-bold md:text-3xl">Un riferimento chiaro per raccontare il progetto</h2>
        <p className="max-w-3xl leading-relaxed text-slate-600">Per presentare CyberAware in modo accurato è utile distinguere la cornice generale dalle singole iniziative. Le divisioni hanno destinatari e livelli di sviluppo differenti: la pagina del progetto offre una panoramica, mentre le schede dedicate descrivono i rispettivi ambiti e lo stato dichiarato.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-5"><h3 className="font-bold">Informazioni da contestualizzare</h3><p className="mt-2 text-sm leading-6 text-slate-600">Nome dell’iniziativa, pubblico a cui si rivolge e stato di avanzamento indicato sul sito.</p></div>
          <div className="rounded-2xl bg-slate-50 p-5"><h3 className="font-bold">Materiali editoriali</h3><p className="mt-2 text-sm leading-6 text-slate-600">Eventuali schede, immagini e dichiarazioni saranno pubblicate quando disponibili e autorizzate.</p></div>
        </div>
      </div>
    </section>

    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-teal-700">Come possiamo aiutarti</p>
        <h2 className="mb-8 text-3xl font-bold tracking-tight">Richieste stampa</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {contactTopics.map(({icon: Icon,title,text}) => <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <Icon className="mb-5 text-teal-800" size={27} aria-hidden="true"/>
            <h3 className="mb-2 text-lg font-bold">{title}</h3>
            <p className="leading-relaxed text-slate-600">{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 py-14 md:py-16">
      <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#e8f2f1] p-7 md:flex-row md:items-center md:p-10">
        <div><h2 className="mb-2 text-2xl font-bold text-[#10243a]">Comunicazioni e aggiornamenti</h2><p className="max-w-2xl text-slate-600">Consulta la sezione notizie per gli aggiornamenti istituzionali effettivamente pubblicati.</p></div>
        <Link href="/notizie" className="inline-flex shrink-0 items-center gap-2 font-semibold text-teal-900 hover:underline">Vai alle notizie <ArrowRight size={18}/></Link>
      </div>
      <p className="mt-6 text-sm text-slate-500">Nota: questa pagina presenta i canali informativi. Non sono pubblicati qui comunicati, loghi scaricabili o dati stampa non ancora disponibili.</p>
    </section>
  </main>;
}
