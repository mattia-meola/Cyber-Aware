import { Link } from "wouter";
import { ArrowRight, Mail, MessageCircle, Newspaper, Handshake, Compass, Info } from "lucide-react";

const topics = [
  { icon: Info, number: "01", title: "Informazioni sul progetto", text: "Per conoscere le finalità e l’impostazione generale del progetto.", href: "/progetto", action: "Scopri il progetto" },
  { icon: Handshake, number: "02", title: "Collaborazioni", text: "Per manifestare interesse verso iniziative comuni, partnership o occasioni di confronto.", href: "/progetto", action: "Consulta il progetto" },
  { icon: Newspaper, number: "03", title: "Stampa e comunicazione", text: "Per richieste editoriali, interviste e informazioni istituzionali.", href: "/press", action: "Visita il Press Center" },
];

export default function Contatti() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10243A] via-[#15384a] to-[#194456] px-4 py-16 text-white md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10 md:h-[30rem] md:w-[30rem]"/>
        <div aria-hidden="true" className="pointer-events-none absolute -right-5 -top-10 h-56 w-56 rounded-full border border-teal-300/20 md:h-80 md:w-80"/>
        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#38D6C0]">Parliamo insieme</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">Ogni progetto inizia da una conversazione.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">Per informazioni su CyberAware, proposte di collaborazione o richieste editoriali, qui trovi il percorso più adatto.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#canali" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A] transition hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Scegli un argomento <ArrowRight size={18} aria-hidden="true"/></a>
            <Link href="/press" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Press Center</Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <section id="canali" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">A chi ti vuoi rivolgere?</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Scegli il percorso più adatto</h2>
            <p className="mt-4 leading-7 text-slate-600">Ogni area rimanda alle informazioni pertinenti, così puoi orientarti prima di inviare una richiesta.</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {topics.map(({icon: Icon,number,title,text,href,action}) => <article key={number} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg md:p-7">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-800"><Icon size={24} aria-hidden="true"/></div>
                <span className="text-sm font-semibold tracking-widest text-slate-400">{number}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{text}</p>
              <Link href={href} className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-800 hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">{action} <ArrowRight size={17} aria-hidden="true"/></Link>
            </article>)}
          </div>
        </section>

        <section aria-labelledby="emergenze-demo-title" className="mt-10 overflow-hidden rounded-3xl border-2 border-red-300 bg-red-50 shadow-sm">
          <div className="bg-red-700 px-7 py-5 text-white md:px-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-red-100">Informazione dimostrativa</p>
            <h2 id="emergenze-demo-title" className="mt-1 text-2xl font-extrabold tracking-wide md:text-3xl">EMERGENZE</h2>
          </div>
          <div className="grid gap-6 p-7 md:grid-cols-[1fr_auto] md:items-center md:px-9">
            <div>
              <p className="max-w-2xl font-semibold leading-7 text-red-950">Recapiti di esempio per la presentazione grafica della sezione.</p>
              <p className="mt-3 text-sm leading-6 text-red-900">I contatti riportati sono segnaposto: non sono recapiti reali e non possono ricevere chiamate o messaggi.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:min-w-[22rem] md:grid-cols-1">
              <div className="rounded-xl border border-red-200 bg-white px-4 py-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-red-700">Email di esempio</span>
                <span className="mt-1 block break-all font-semibold text-slate-900">emergenze@example.com</span>
              </div>
              <div className="rounded-xl border border-red-200 bg-white px-4 py-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-red-700">Telefono di esempio</span>
                <span className="mt-1 block font-semibold text-slate-900">+39 000 000 0000</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-3xl bg-slate-50 p-7 md:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-teal-700">Prima di scriverci</p>
          <h2 className="mt-2 text-2xl font-bold">Come preparare una richiesta chiara</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Quando sarà attivato un canale ufficiale, una richiesta ben organizzata potrà aiutarci a individuare più facilmente l’argomento e il contesto. È utile indicare la pagina o l’iniziativa a cui ci si riferisce, spiegare brevemente il motivo del contatto e specificare se esiste una scadenza.</p>
          <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-700 sm:grid-cols-3">
            <li className="rounded-xl bg-white p-4"><strong className="block">Contesto</strong>La pagina o il progetto di riferimento.</li>
            <li className="rounded-xl bg-white p-4"><strong className="block">Obiettivo</strong>L’informazione o il confronto che si desidera avviare.</li>
            <li className="rounded-xl bg-white p-4"><strong className="block">Tempistiche</strong>Eventuali date utili, se pertinenti.</li>
          </ul>
          <p className="mt-4 text-sm text-slate-500">Queste indicazioni sono orientative: al momento non è disponibile un modulo per l’invio delle richieste.</p>
        </section>

        <section className="mt-14 grid gap-8 border-t border-slate-200 pt-12 md:grid-cols-[1fr_0.85fr] md:pt-16">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10243A] text-[#38D6C0]"><MessageCircle size={24} aria-hidden="true"/></div>
            <h2 className="mt-5 text-2xl font-bold">Canali ufficiali</h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-600">I recapiti verranno indicati in questa sezione quando saranno verificati e sarà disponibile un canale effettivamente presidiato. Non vengono mostrati indirizzi o numeri di esempio come se fossero contatti reali.</p>
          </div>
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-6 md:p-7">
            <div className="flex items-center gap-2 font-bold text-amber-950"><Mail size={19}/> Stato dei contatti</div>
            <p className="mt-3 text-sm leading-6 text-amber-900">Questa versione del sito è dimostrativa. Al momento non è attivo un modulo di invio né viene dichiarato un indirizzo email operativo.</p>
            <p className="mt-3 text-sm leading-6 text-amber-900">Non inserire o trasmettere dati personali attraverso recapiti di esempio.</p>
          </aside>
        </section>

        <section className="mt-14 rounded-3xl bg-[#10243A] p-7 text-white md:mt-20 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#38D6C0]"><Compass size={17} aria-hidden="true"/> Continua a esplorare</div>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">Conosci meglio CyberAware</h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-300">Consulta la presentazione istituzionale e le informazioni generali.</p>
          </div>
          <Link href="/progetto" className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A] transition hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:mt-0">Il progetto <ArrowRight size={18}/></Link>
        </section>
      </main>
    </div>
  );
}
