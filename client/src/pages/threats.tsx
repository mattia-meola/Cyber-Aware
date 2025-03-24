import { useQuery } from '@tanstack/react-query';
import { Shield, AlertTriangle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeIn, staggerChildren } from '@/lib/animations';
import { Resource } from '@shared/schema';
import Footer from '@/components/footer';

export default function Threats() {
  // Ottieni tutte le risorse dalla categoria "minacce"
  const { data: threats, isLoading, error } = useQuery({
    queryKey: ['/api/resources/category/minacce'],
    retry: 1,
  });

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Hero della pagina */}
      <div className="bg-gradient-to-b from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-700">
                  <Shield size={32} />
                </div>
              </div>
              <h1 className="text-4xl font-bold mb-4">Minacce Informatiche</h1>
              <p className="text-xl opacity-90 mb-8">
                Scopri le principali minacce digitali e come proteggerti efficacemente dagli attacchi informatici.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Intro sezione */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Conoscere le minacce per prevenirle</h2>
            <p className="text-gray-600 mb-6">
              Nel panorama digitale odierno, la conoscenza delle minacce informatiche rappresenta il primo passo verso una protezione efficace. 
              Cyber Aware ti offre informazioni aggiornate e dettagliate sulle principali minacce online, 
              aiutandoti a riconoscere i segnali di pericolo e ad adottare le migliori strategie difensive.
            </p>
          </div>
        </div>
      </div>

      {/* Contenuto principale */}
      <div className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          {isLoading ? (
            // Stato di caricamento
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : error ? (
            // Gestione errori
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md flex items-center justify-center">
              <AlertTriangle className="mr-2" />
              <span>Si è verificato un errore nel caricamento delle risorse.</span>
            </div>
          ) : (
            // Visualizzazione delle minacce
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
              variants={staggerChildren}
              initial="hidden"
              animate="visible"
            >
              {threats?.data?.map((threat: Resource) => (
                <motion.div 
                  key={threat.id}
                  className="bg-white p-6 rounded-lg shadow-md border border-gray-100"
                  variants={fadeIn}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-600 mr-4">
                      <AlertTriangle size={20} />
                    </div>
                    <h3 className="text-xl font-semibold">{threat.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{threat.description}</p>
                  <div className="mt-4">
                    <button className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                      Leggi di più <Zap size={16} className="ml-2" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Sezione di consigli */}
      <div className="bg-blue-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
              Come proteggersi dalle minacce
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  Mantieni aggiornati i tuoi dispositivi
                </h3>
                <p className="text-gray-600">
                  Assicurati che il sistema operativo e le applicazioni siano sempre aggiornate con le ultime patch di sicurezza.
                </p>
              </div>
              
              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  Utilizza password robuste e uniche
                </h3>
                <p className="text-gray-600">
                  Crea password complesse e diverse per ogni servizio, utilizzando un password manager per gestirle in sicurezza.
                </p>
              </div>
              
              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  Attiva l'autenticazione a due fattori
                </h3>
                <p className="text-gray-600">
                  Aggiungi un ulteriore livello di protezione ai tuoi account attivando la verifica in due passaggi.
                </p>
              </div>
              
              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  Fai attenzione al phishing
                </h3>
                <p className="text-gray-600">
                  Verifica sempre l'identità del mittente e non cliccare su link sospetti nelle email o nei messaggi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}