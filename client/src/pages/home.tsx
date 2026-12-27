import { Link } from "wouter";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import HowItWorksSection from "@/components/how-it-works-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <HeroSection />
      <section className="bg-slate-950 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="uppercase tracking-widest text-sm font-semibold text-teal-300">CyberAware · Ecosistema</p>
          <h2 className="text-3xl md:text-5xl font-bold my-4">Un ecosistema, quattro divisioni</h2>
          <p className="text-slate-300 mb-8 max-w-2xl">Intelligence, assistenza documentale e formazione: quattro progetti sotto un'unica identità.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {slug:"mosaic",name:"MOSAIC",label:"Intelligence B2B",color:"#38d6c0"},
              {slug:"civis",name:"CIVIS",label:"Assistenza documentale",color:"#60a5fa"},
              {slug:"academy",name:"CyberAware Academy",label:"Formazione professionale",color:"#c4b5fd"},
              {slug:"kids",name:"CyberAware Kids",label:"Educazione e gioco",color:"#fbbf24"}
            ].map(d => <Link key={d.slug} href={`/divisioni/${d.slug}`} className="rounded-2xl border border-slate-700 bg-slate-900 p-5 hover:bg-slate-800 transition-colors">
              <span className="block h-1 w-10 rounded-full mb-5" style={{background:d.color}}/>
              <h3 className="text-xl font-bold">{d.name}</h3>
              <p className="text-slate-300 mt-2">{d.label}</p>
              <span className="block mt-4 font-semibold" style={{color:d.color}}>Scopri →</span>
            </Link>)}
          </div>
          <Link href="/divisioni" className="inline-block mt-8 text-teal-300 font-semibold hover:underline">Tutte le divisioni →</Link>
        </div>
      </section>
      <FeaturesSection />
      <HowItWorksSection />
      <Footer />
    </div>
  );
}
