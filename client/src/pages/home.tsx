import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import HowItWorksSection from "@/components/how-it-works-section";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <section className="bg-slate-50 text-slate-900 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700 mb-3">La nostra missione</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Rendere la conoscenza digitale più accessibile.</h2>
          <p className="max-w-3xl text-lg text-slate-600">CyberAware nasce per collegare intelligence, assistenza documentale e formazione in un unico ecosistema. Ogni divisione si rivolge a esigenze diverse, con un approccio comune alla conoscenza e alla consapevolezza.</p>
        </div>
      </section>
      <section className="bg-[#10243A] text-white py-14 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">Trova la divisione che fa per te</h2>
            <p className="text-slate-200">Consulta i progetti e il loro stato di sviluppo.</p>
          </div>
          <Link href="/divisioni" className="inline-flex items-center gap-2 rounded-xl bg-[#38D6C0] text-[#10243A] px-6 py-3 font-semibold hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Scopri le divisioni <ArrowRight size={20}/></Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
