import { useQuery } from '@tanstack/react-query';
import { Newspaper, Calendar, User, AlertTriangle, Clock, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeIn, staggerChildren } from '@/lib/animations';
import { Resource } from '@shared/schema';
import Footer from '@/components/footer';

export default function Notizie() {
  // Ottieni tutte le risorse dalla categoria "notizie"
  const { data: newsResources, isLoading, error } = useQuery({
    queryKey: ['/api/resources/category/notizie'],
    retry: 1,
  });

  // Funzione per formattare le date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Hero della pagina */}
      <div className="bg-gradient-to-b from-blue-800 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-700">
                  <Newspaper size={32} />
                </div>
              </div>
              <h1 className="text-4xl font-bold mb-4">Ultime Notizie</h1>
              <p className="text-xl opacity-90 mb-8">
                Rimani aggiornato sulle ultime novità nel campo della sicurezza informatica
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Contenuto principale */}
      <div className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {isLoading ? (
              // Stato di caricamento
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : error ? (
              // Gestione errori
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md flex items-center justify-center">
                <AlertTriangle className="mr-2" />
                <span>Si è verificato un errore nel caricamento delle notizie.</span>
              </div>
            ) : (
              // Visualizzazione delle notizie
              <motion.div 
                className="space-y-10"
                variants={staggerChildren}
                initial="hidden"
                animate="visible"
              >
                {/* Se non ci sono notizie, mostra un messaggio */}
                {!newsResources?.data?.length && (
                  <div className="text-center py-12">
                    <Newspaper className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-700">Nessuna notizia disponibile</h3>
                    <p className="text-gray-500 mt-2">
                      Torna presto per nuovi aggiornamenti sulla sicurezza informatica.
                    </p>
                  </div>
                )}

                {newsResources?.data?.map((news: Resource) => (
                  <motion.article 
                    key={news.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden"
                    variants={fadeIn}
                  >
                    <div className="p-6">
                      <div className="flex flex-wrap text-sm text-gray-500 mb-3 gap-4">
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-1" />
                          <span>{news.createdAt ? formatDate(news.createdAt.toString()) : 'Data non disponibile'}</span>
                        </div>
                        {news.author && (
                          <div className="flex items-center">
                            <User size={16} className="mr-1" />
                            <span>{news.author}</span>
                          </div>
                        )}
                        <div className="flex items-center">
                          <Tag size={16} className="mr-1" />
                          <span>Sicurezza Informatica</span>
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold mb-3 text-gray-800">{news.title}</h2>
                      <p className="text-gray-600 mb-4">{news.description}</p>
                      
                      {/* Contenuto dell'articolo in versione abbreviata */}
                      <div className="text-gray-700 mb-6">
                        <p>{`${news.content?.substring(0, 250)}${news.content?.length > 250 ? '...' : ''}`}</p>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                          Leggi l'articolo completo
                        </button>
                        <div className="flex items-center text-gray-500">
                          <Clock size={16} className="mr-1" />
                          <span>5 min di lettura</span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Sezione iscrizione newsletter */}
      <div className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Ricevi le notizie direttamente nella tua casella</h2>
            <p className="opacity-90 mb-8">
              Iscriviti alla nostra newsletter per ricevere aggiornamenti settimanali sulle ultime novità
              nel campo della sicurezza informatica.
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
              Riceverai solo contenuti rilevanti. Puoi cancellare l'iscrizione in qualsiasi momento.
            </p>
          </div>
        </div>
      </div>

      {/* Categorie di notizie */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">Esplora per categoria</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center hover:bg-blue-100 transition-colors cursor-pointer">
                <div className="text-blue-600 font-semibold">Malware e Virus</div>
                <div className="text-gray-500 text-sm">18 articoli</div>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg text-center hover:bg-red-100 transition-colors cursor-pointer">
                <div className="text-red-600 font-semibold">Data Breach</div>
                <div className="text-gray-500 text-sm">12 articoli</div>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg text-center hover:bg-green-100 transition-colors cursor-pointer">
                <div className="text-green-600 font-semibold">Privacy</div>
                <div className="text-gray-500 text-sm">15 articoli</div>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg text-center hover:bg-purple-100 transition-colors cursor-pointer">
                <div className="text-purple-600 font-semibold">Hacking</div>
                <div className="text-gray-500 text-sm">23 articoli</div>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg text-center hover:bg-yellow-100 transition-colors cursor-pointer">
                <div className="text-yellow-600 font-semibold">Phishing</div>
                <div className="text-gray-500 text-sm">14 articoli</div>
              </div>
              
              <div className="bg-indigo-50 p-4 rounded-lg text-center hover:bg-indigo-100 transition-colors cursor-pointer">
                <div className="text-indigo-600 font-semibold">Ransomware</div>
                <div className="text-gray-500 text-sm">9 articoli</div>
              </div>
              
              <div className="bg-pink-50 p-4 rounded-lg text-center hover:bg-pink-100 transition-colors cursor-pointer">
                <div className="text-pink-600 font-semibold">Social Engineering</div>
                <div className="text-gray-500 text-sm">11 articoli</div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg text-center hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="text-gray-600 font-semibold">Tutte le categorie</div>
                <div className="text-gray-500 text-sm">102 articoli</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}