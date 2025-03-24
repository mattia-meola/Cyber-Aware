import { Shield, Users, BookOpen, Bell, Lock, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeIn, staggerChildren } from '@/lib/animations';

// Componente per singola feature card
const FeatureCard = ({ icon: Icon, title, description }: { 
  icon: React.ElementType, 
  title: string, 
  description: string 
}) => {
  return (
    <motion.div 
      className="bg-white p-6 rounded-lg shadow-md border border-gray-100"
      variants={fadeIn}
    >
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Protezione dalle Minacce",
      description: "Scopri le più recenti minacce informatiche e come proteggerti efficacemente."
    },
    {
      icon: Users,
      title: "Community Attiva",
      description: "Unisciti alla nostra community per condividere esperienze e consigli sulla sicurezza."
    },
    {
      icon: BookOpen,
      title: "Risorse Educative",
      description: "Accedi a guide, tutorial e corsi per migliorare le tue competenze di cybersecurity."
    },
    {
      icon: Bell,
      title: "Avvisi di Sicurezza",
      description: "Ricevi notifiche tempestive su nuove vulnerabilità e minacce emergenti."
    },
    {
      icon: Lock,
      title: "Privacy Garantita",
      description: "Impara a proteggere la tua privacy online con strumenti e pratiche efficaci."
    },
    {
      icon: Zap,
      title: "Strumenti Interattivi",
      description: "Utilizza i nostri strumenti interattivi per valutare e migliorare la tua sicurezza."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Caratteristiche Principali</h2>
          <p className="text-lg text-gray-600">
            Cyber Aware offre strumenti e risorse complete per migliorare la tua sicurezza digitale
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}