import { useQuery } from '@tanstack/react-query';
import { Lock, AlertTriangle, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeIn, staggerChildren } from '@/lib/animations';
import { Resource } from '@shared/schema';
import { useLanguage } from '../contexts/LanguageContext';

export default function Security() {
  const { t } = useLanguage();
  
  // Ottieni tutte le risorse dalla categoria "sicurezza"
  const { data: securityResources, isLoading, error } = useQuery({
    queryKey: ['/api/resources/category/sicurezza'],
    retry: 1,
  });

  return (
    <div className="min-h-screen bg-transparent font-sans text-foreground">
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
                  <Lock size={32} />
                </div>
              </div>
              <h1 className="text-4xl font-bold mb-4">{t('security.title')}</h1>
              <p className="text-xl opacity-90 mb-8">
                {t('security.passwords_desc')}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Intro sezione */}
      <div className="bg-white/65 backdrop-blur-sm py-12 border-y border-white/60">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">{t('security.title')}</h2>
            <p className="text-gray-600 mb-6">
              {t('security.intro')}
            </p>
          </div>
        </div>
      </div>

      {/* Contenuto principale */}
      <div className="py-12 bg-slate-50/45">
        <div className="container mx-auto px-4">
          {isLoading ? (
            // Stato di caricamento
            <div className="flex justify-center items-center py-20">
              <div className="flex flex-col items-center gap-3"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div><p className="text-sm text-slate-600">{t('security.loading')}</p></div>
            </div>
          ) : error ? (
            // Gestione errori
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md flex items-center justify-center">
              <AlertTriangle className="mr-2" />
              <span>{t('error')}</span>
            </div>
          ) : (
            // Visualizzazione delle risorse di sicurezza
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
              variants={staggerChildren}
              initial="hidden"
              animate="visible"
            >
              {securityResources?.data?.length ? securityResources.data.map((resource: Resource) => (
                <motion.div 
                  key={resource.id}
                  className="bg-white p-6 rounded-lg shadow-md border border-gray-100"
                  variants={fadeIn}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mr-4">
                      <Lock size={20} />
                    </div>
                    <h3 className="text-xl font-semibold">{resource.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{resource.description}</p>
                  <div className="mt-4">
                    <button className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
                      {t('resources.read_more')} <ExternalLink size={16} className="ml-2" />
                    </button>
                  </div>
                </motion.div>
              )) : <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white/80 p-8 text-center text-slate-600">{t('security.empty')}</div>}
            </motion.div>
          )}
        </div>
      </div>

      {/* Sezione strumenti consigliati */}
      <div className="bg-gradient-to-br from-sky-50/80 to-teal-50/70 py-12 border-y border-white/60">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
              {t('resources.tools')}
            </h2>
            
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  {t('security.passwords')}
                </h3>
                <p className="text-gray-600 mb-3">
                  {t('security.updates_desc')}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Bitwarden</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">LastPass</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">1Password</span>
                </div>
              </div>
              
              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  {t('security.2fa')}
                </h3>
                <p className="text-gray-600 mb-3">
                  {t('security.2fa_desc')}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Google Authenticator</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Authy</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Microsoft Authenticator</span>
                </div>
              </div>
              
              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  {t('security.vpn')}
                </h3>
                <p className="text-gray-600 mb-3">
                  {t('security.vpn_desc')}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">NordVPN</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">ExpressVPN</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">ProtonVPN</span>
                </div>
              </div>
              
              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-semibold text-lg mb-2 text-gray-800">
                  {t('security.updates')}
                </h3>
                <p className="text-gray-600 mb-3">
                  {t('security.updates_desc')}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Bitdefender</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Kaspersky</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">ESET</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}