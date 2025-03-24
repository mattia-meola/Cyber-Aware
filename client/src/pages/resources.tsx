import { useQuery } from '@tanstack/react-query';
import { BookOpen, AlertTriangle, Download, Film, FileText, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeIn, staggerChildren } from '@/lib/animations';
import { Resource } from '@shared/schema';
import Footer from '@/components/footer';

export default function Resources() {
  // Ottieni tutte le risorse dalla categoria "risorse"
  const { data: educationalResources, isLoading, error } = useQuery({
    queryKey: ['/api/resources/category/risorse'],
    retry: 1,
  });

  // Definizione delle diverse tipologie di risorse
  const resourceTypes = [
    {
      icon: FileText,
      title: "Guide e manuali",
      description: "Documenti dettagliati su vari argomenti di sicurezza informatica.",
      color: "blue"
    },
    {
      icon: Film,
      title: "Video tutorial",
      description: "Guide video passo-passo per implementare misure di sicurezza.",
      color: "green"
    },
    {
      icon: Download,
      title: "Strumenti e software",
      description: "Risorse software gratuite per migliorare la tua sicurezza.",
      color: "purple"
    },
    {
      icon: Globe,
      title: "Corsi online",
      description: "Percorsi formativi completi su cybersecurity e privacy.",
      color: "orange"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Hero della pagina */}
      <div className="bg-gradient-to-b from-blue-700 to-blue-500 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-700">
                  <BookOpen size={32} />
                </div>
              </div>
              <h1 className="text-4xl font-bold mb-4">Risorse Educative</h1>
              <p className="text-xl opacity-90 mb-8">
                Scopri guide, tutorial e strumenti per approfondire le tue conoscenze sulla sicurezza informatica.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Sezione tipologie di risorse */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">Tipologie di risorse disponibili</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resourceTypes.map((type, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-100 text-center">
                <div className={`w-12 h-12 mx-auto bg-${type.color}-100 rounded-full flex items-center justify-center text-${type.color}-600 mb-4`}>
                  <type.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{type.title}</h3>
                <p className="text-gray-600 text-sm">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contenuto principale */}
      <div className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">Le nostre risorse educative</h2>
          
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
            // Visualizzazione delle risorse educative
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={staggerChildren}
              initial="hidden"
              animate="visible"
            >
              {educationalResources?.data?.map((resource: Resource) => (
                <motion.div 
                  key={resource.id}
                  className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col h-full"
                  variants={fadeIn}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mr-4">
                      <BookOpen size={20} />
                    </div>
                    <h3 className="text-xl font-semibold">{resource.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4 flex-grow">{resource.description}</p>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors w-full">
                      Accedi alla risorsa
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Sezione iscrizione newsletter */}
      <div className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Ricevi aggiornamenti sulle nuove risorse</h2>
            <p className="opacity-90 mb-8">
              Iscriviti alla nostra newsletter per ricevere notifiche quando pubblichiamo nuove guide, 
              corsi o strumenti per la sicurezza informatica.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <input 
                type="email" 
                placeholder="La tua email" 
                className="px-4 py-2 rounded-md border-0 text-gray-800 flex-grow max-w-md"
              />
              <button className="px-6 py-2 bg-white text-blue-600 font-medium rounded-md hover:bg-gray-100 transition-colors">
                Iscriviti
              </button>
            </div>
            <p className="text-sm mt-4 opacity-75">
              Non condivideremo mai il tuo indirizzo email. Puoi cancellare l'iscrizione in qualsiasi momento.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}