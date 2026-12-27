import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import BrandMark from "./brand-mark";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#10243A] px-4 py-16 text-white md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{backgroundImage: "radial-gradient(circle at 80% 45%, #267d82 0%, transparent 42%), linear-gradient(90deg, #ffffff0a 1px, transparent 1px), linear-gradient(#ffffff0a 1px, transparent 1px)", backgroundSize: "auto, 48px 48px, 48px 48px"}} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-white/5 px-4 py-2 text-sm font-semibold text-[#38D6C0]"><span className="h-2 w-2 rounded-full bg-[#38D6C0]" aria-hidden="true"/> Ecosistema Cyber Aware</p>
          <h1 className="mb-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">Conoscenza e consapevolezza digitale.</h1>
          <p className="mb-8 max-w-2xl text-lg leading-8 text-slate-200">Cyber Aware collega intelligence, assistenza documentale e formazione in un ecosistema di progetti rivolto a cittadini, organizzazioni e giovani.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/divisioni" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] px-6 py-3 font-semibold text-[#10243A] hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Esplora le divisioni <ArrowRight size={20}/></Link>
            <Link href="/progetto" className="inline-flex items-center rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Il progetto</Link>
          </div>
        </div>
        <div aria-hidden="true" className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block">
          <div className="absolute inset-0 rounded-full border border-teal-300/20"/>
          <div className="absolute inset-[12%] rounded-full border border-teal-300/30"/>
          <div className="absolute inset-[25%] rounded-full border border-teal-300/40 bg-[#10243A]"/>
          <div className="absolute inset-[34%] flex items-center justify-center"><BrandMark className="h-full w-full"/></div>
          {["MOSAIC", "CIVIS", "Academy", "Kids"].map((name,i) => <span key={name} className={["absolute left-1/2 top-0 -translate-x-1/2","absolute right-0 top-1/2 -translate-y-1/2","absolute bottom-0 left-1/2 -translate-x-1/2","absolute left-0 top-1/2 -translate-y-1/2"][i] + " rounded-full border border-teal-300/30 bg-[#10243A] px-3 py-1 text-xs font-semibold text-[#38D6C0]"}>{name}</span>)}
        </div>
      </div>
    </section>
  );
}
