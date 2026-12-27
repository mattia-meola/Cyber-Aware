import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const steps = [
  { title: "Esplora l’ecosistema", description: "Scopri le quattro divisioni e i rispettivi ambiti di attività." },
  { title: "Scegli il tuo percorso", description: "Consulta le pagine dedicate per individuare il progetto più pertinente alle tue esigenze." },
  { title: "Approfondisci", description: "Leggi le presentazioni e verifica lo stato di sviluppo di ogni divisione." }
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 bg-white text-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-3">Come funziona CyberAware</h2>
        <p className="text-lg text-slate-600 mb-8">Un percorso semplice per orientarsi tra le divisioni.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => <div key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-teal-700 font-semibold mb-3">0{i + 1}</p>
            <h3 className="text-xl font-bold mb-2">{step.title}</h3>
            <p className="text-slate-600">{step.description}</p>
          </div>)}
        </div>
        <Link href="/divisioni" className="inline-flex items-center gap-2 text-teal-700 font-semibold mt-8 hover:underline">Vai alle divisioni <ArrowRight size={18}/></Link>
      </div>
    </section>
  );
}
