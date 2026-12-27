import { Link } from "wouter";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import HowItWorksSection from "@/components/how-it-works-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <HeroSection />
      <section className="bg-blue-950 text-white py-12 px-4"><div className="max-w-6xl mx-auto"><p className="uppercase tracking-widest text-sm text-blue-200">CyberAware</p><h2 className="text-3xl font-bold my-3">Un ecosistema, quattro divisioni</h2><p className="text-blue-100 mb-5">MOSAIC, CIVIS, Academy e Kids: intelligence, assistenza documentale e formazione.</p><Link href="/divisioni" className="inline-block bg-white text-blue-950 rounded-lg px-5 py-3 font-semibold hover:bg-blue-100">Esplora le divisioni →</Link></div></section>
      <FeaturesSection />
      <HowItWorksSection />
      <Footer />
    </div>
  );
}
