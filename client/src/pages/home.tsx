import { Link } from "wouter";
import { ArrowRight, Layers, BookOpen, FileText, Users, Building2, GraduationCap, Compass, FileCheck, BookOpenCheck, Sparkles } from "lucide-react";
import HeroSection from "@/components/hero-section";
const divisions = [
  { icon: Compass, name: "MOSAIC", path: "/divisioni/mosaic", label: "Intelligence", description: "Un progetto dedicato alla conoscenza e all’interpretazione delle informazioni." },
  { icon: FileCheck, name: "CIVIS", path: "/divisioni/civis", label: "Assistenza documentale", description: "Un punto di riferimento per orientarsi tra informazioni e documentazione." },
  { icon: BookOpenCheck, name: "CyberAware Academy", path: "/divisioni/academy", label: "Formazione", description: "Un percorso di apprendimento per sviluppare conoscenze e competenze digitali." },
  { icon: Sparkles, name: "CyberAware Kids", path: "/divisioni/kids", label: "Educazione", description: "Contenuti educativi pensati per i più giovani e per chi li accompagna." },
];
const areas = [
  { icon: Layers, title: "Intelligence", description: "Organizzare informazioni e contesto per favorire una lettura consapevole." },
  { icon: FileText, title: "Assistenza documentale", description: "Rendere più accessibili i percorsi informativi e documentali." },
  { icon: BookOpen, title: "Formazione", description: "Promuovere conoscenza e apprendimento lungo diverse fasce di età." },
];
const audiences = [
  { icon: Users, title: "Cittadini", description: "Orientamento e conoscenza per affrontare le sfide digitali." },
  { icon: Building2, title: "Organizzazioni", description: "Approfondimenti e progetti rivolti alle esigenze organizzative." },
  { icon: GraduationCap, title: "Giovani ed educatori", description: "Percorsi educativi per costruire consapevolezza fin dall’inizio." },
];
const primary = "inline-flex items-center gap-2 rounded-xl bg-[#10243A] px-5 py-3 font-semibold text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600";

function NetworkAccent() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 360 240" className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-40" fill="none">
      <g stroke="currentColor" strokeWidth="1.5">
        <path d="M20 50 L120 100 L210 30 L310 90 L250 190 L120 100 L80 220 M210 30 L250 190 M310 90 L350 210" />
      </g>
      {[ [20,50], [120,100], [210,30], [310,90], [250,190], [80,220], [350,210] ].map(([x,y]) => <circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}
    </svg>
  );
}

export default function Home() {
  return (
    <div className="bg-white font-sans text-slate-900">
      <HeroSection />
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-teal-50"><div className="hidden text-teal-700 md:block"><NetworkAccent /></div><div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-700">Chi siamo</p>
        <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">Una visione comune per la consapevolezza digitale.</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Cyber Aware è un ecosistema di progetti che collega intelligence, assistenza documentale e formazione. Le divisioni hanno identità differenti, ma condividono l’obiettivo di rendere la conoscenza digitale più accessibile.</p>
        <Link href="/progetto" className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-800 underline">Scopri il progetto <ArrowRight size={18}/></Link>
      </div></section>
      <section className="bg-[#e6f1f2] px-4 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">La nostra missione</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Tre ambiti complementari</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {areas.map(({icon: Icon, title, description}) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><Icon size={28} className="text-teal-700" aria-hidden="true"/><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-slate-600">{description}</p></article>)}
          </div>
        </div>
      </section>
      <section className="bg-white"><div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Ecosistema</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Quattro divisioni, un’unica visione</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Esplora i progetti e scopri i rispettivi ambiti di riferimento.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {divisions.map(d => <article key={d.path} className="flex flex-col group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:p-8">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#267d82] via-[#38D6C0] to-transparent"/><div className="mb-5 flex items-center justify-between"><span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#10243A] text-[#38D6C0]"><d.icon size={26} aria-hidden="true"/></span><span className="text-sm font-semibold uppercase tracking-wider text-teal-700">{d.label}</span></div>
            <h3 className="mt-2 text-2xl font-bold">{d.name}</h3>
            <p className="mb-5 mt-3 flex-1 leading-7 text-slate-600">{d.description}</p>
            <Link href={d.path} className="inline-flex items-center gap-2 self-start font-semibold text-teal-800 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Esplora {d.name} <ArrowRight size={18}/></Link>
          </article>)}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/divisioni" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 transition-colors hover:border-teal-700 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">Scopri tutte le divisioni <ArrowRight size={18}/></Link>
        </div>
      </div></section>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#10243A] to-[#194456] px-4 py-16 text-white md:py-20">
        <div className="hidden text-[#38D6C0] md:block"><NetworkAccent /></div>
        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#38D6C0]">Come orientarsi</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Un percorso attraverso l’ecosistema</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {["Individua il tuo ambito", "Scopri la divisione", "Approfondisci il progetto"].map((s,i) => <li key={s} className="border-t border-white/25 pt-5"><span className="text-[#38D6C0]">0{i+1}</span><h3 className="mt-2 text-xl font-semibold">{s}</h3></li>)}
          </ol>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#edf3f8]"><div className="hidden text-sky-700 md:block"><NetworkAccent /></div><div className="relative mx-auto max-w-6xl px-4 py-16 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Destinatari</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">A chi si rivolge Cyber Aware</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {audiences.map(({icon: Icon,title,description}) => <article key={title} className="border-t border-slate-200 pt-5"><Icon size={26} className="text-teal-700" aria-hidden="true"/><h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-slate-600">{description}</p></article>)}
        </div>
      </div></section>
      <section className="bg-[#f0f6f7] px-4 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Centro risorse</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Conoscenza da esplorare</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {href:"/risorse", title:"Biblioteca delle risorse", description:"Consulta i contenuti di approfondimento del progetto."},
              {href:"/progetto", title:"Identità e metodologia", description:"Scopri la visione e gli ambiti di Cyber Aware."},
              {href:"/press", title:"Press Center", description:"Consulta la pagina informativa dedicata alla stampa e alla presentazione del progetto."}
            ].map(item => <Link key={item.href} href={item.href} className="ca-panel group flex items-center justify-between gap-4 bg-white p-6 transition-shadow hover:shadow-lg">
              <div><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-2 text-slate-600">{item.description}</p></div>
              <ArrowRight className="shrink-0 text-teal-700" aria-hidden="true"/>
            </Link>)}
          </div>
        </div>
      </section>
      <section className="bg-white px-4 py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div><p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Approfondimenti</p><h2 className="mt-2 text-2xl font-bold">Notizie e aggiornamenti</h2><p className="mt-2 text-slate-600">Consulta lo spazio dedicato agli aggiornamenti del progetto.</p></div>
          <Link href="/notizie" className={primary}>Vai alle notizie <ArrowRight size={18}/></Link>
        </div>
      </section>
      <section className="bg-gradient-to-r from-[#10243A] to-[#194456] text-white"><div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Esplora Cyber Aware</h2>
        <p className="mt-3 text-slate-200">Approfondisci il progetto o consulta la pagina dei contatti.</p>
        <div className="mt-6 flex flex-wrap gap-4"><Link href="/progetto" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] px-5 py-3 font-semibold text-[#10243A]">Il progetto <ArrowRight size={18}/></Link><Link href="/contatti" className="inline-flex items-center rounded-xl border border-white/40 px-5 py-3 font-semibold">Contatti</Link></div>
      </div></section>
    </div>
  );
}
