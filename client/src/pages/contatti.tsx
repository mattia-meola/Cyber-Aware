import { Link } from "wouter";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import Footer from "@/components/footer";

export default function Contatti() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="bg-[#10243A] px-4 py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm text-slate-300 hover:text-white focus-visible:underline">Home</Link>
          <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#38D6C0]"><Mail size={28}/></div>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-[#38D6C0]">Contatti</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Parliamo del progetto.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Questa pagina sarà il punto di riferimento per richieste di informazioni, collaborazioni e comunicazioni relative all’ecosistema CyberAware.</p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-14 md:py-20">
        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-9">
          <div className="flex items-center gap-3"><MessageCircle className="text-teal-700" size={26}/><h2 className="text-2xl font-bold">Canali di contatto</h2></div>
          <p className="mt-4 leading-7 text-slate-600">I recapiti ufficiali e il modulo di contatto saranno pubblicati quando saranno disponibili un indirizzo verificato, un’informativa privacy applicabile e un servizio di gestione dei messaggi effettivamente operativo.</p>
          <p className="mt-4 text-slate-600">Email di esempio (non operativa): <span className="font-medium">contatti@cyberaware.example</span></p>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">Progetto dimostrativo: i recapiti di esempio non sono operativi. Non inviare dati personali. Al momento non è attivo un modulo di invio.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">Vuoi conoscere le divisioni?</h2>
          <p className="mt-2 text-slate-600">Puoi consultare le presentazioni e lo stato dichiarato dei quattro progetti.</p>
          <Link href="/divisioni" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#10243A] px-5 py-3 font-semibold text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><ArrowRight size={18}/> Esplora le divisioni</Link>
        </section>
      </div>
      <Footer/>
    </div>
  );
}
