import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeIn, slideUp } from '@/lib/animations';

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Informati sulle minacce",
      description: "Scopri le più recenti minacce informatiche e come riconoscerle prima di caderne vittima.",
      points: [
        "Phishing e attacchi social engineering",
        "Malware e ransomware",
        "Violazioni di dati e furto d'identità"
      ]
    },
    {
      number: "02",
      title: "Impara a proteggerti",
      description: "Accedi alle nostre guide dettagliate su come implementare efficaci misure di sicurezza.",
      points: [
        "Password sicure e autenticazione a due fattori",
        "Protezione dei dispositivi personali",
        "Navigazione sicura e privacy online"
      ]
    },
    {
      number: "03",
      title: "Migliora continuamente",
      description: "Utilizza i nostri strumenti e resta aggiornato sulle nuove best practice di sicurezza.",
      points: [
        "Test di vulnerabilità interattivi",
        "Aggiornamenti regolari sulle nuove minacce",
        "Consigli personalizzati in base al tuo profilo"
      ]
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Come Funziona</h2>
          <p className="text-lg text-gray-600">
            Cyber Aware ti accompagna in un percorso di consapevolezza e protezione digitale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={slideUp}
              custom={index * 0.2}
            >
              <div className="bg-blue-50 rounded-lg p-8 h-full border-t-4 border-blue-600">
                <div className="text-4xl font-bold text-blue-200 mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 mb-6">{step.description}</p>
                
                <ul className="space-y-2">
                  {step.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start">
                      <Check className="text-green-500 h-5 w-5 mt-0.5 mr-2" />
                      <span className="text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}