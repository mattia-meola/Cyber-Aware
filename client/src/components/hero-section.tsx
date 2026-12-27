import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import BrandMark from "./brand-mark";

export default function HeroSection() {
  return (
    <section className="bg-[#10243A] text-white py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#38D6C0] mb-4">Ecosistema CyberAware</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">Cyber Aware: conoscenza e consapevolezza digitale.</h1>
          <p className="text-lg text-slate-200 mb-8">CyberAware riunisce quattro divisioni complementari dedicate alle organizzazioni, ai cittadini e all’apprendimento.</p>
          <div className="flex flex-wrap items-center gap-4">
          <Link href="/divisioni" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] text-[#10243A] px-6 py-3 font-semibold hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Esplora le divisioni <ArrowRight size={20}/></Link>
          <Link href="/progetto" className="inline-flex items-center rounded-xl border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Il progetto</Link>
          </div>
        </div>
        <div className="hidden md:flex items-center justify-center rounded-full border border-teal-300/30 bg-white/5 w-56 h-56 shrink-0" aria-hidden="true">
          <BrandMark className="w-36 h-36"/>
        </div>
      </div>
    </section>
  );
}
