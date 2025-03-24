import { createContext, useState, useContext, useEffect, ReactNode } from 'react';

// Tipi di lingue supportate
export type LanguageCode = 'it' | 'en' | 'fr' | 'de';

// Interfaccia per il contesto della lingua
interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (key: string) => string;
}

// Valore di default per il contesto
const defaultLanguageContext: LanguageContextType = {
  language: 'it',
  setLanguage: () => {},
  t: (key: string) => key,
};

// Creazione del contesto
export const LanguageContext = createContext<LanguageContextType>(defaultLanguageContext);

// Hook personalizzato per usare il contesto della lingua
export const useLanguage = () => useContext(LanguageContext);

// Props per il provider
interface LanguageProviderProps {
  children: ReactNode;
}

// Provider del contesto della lingua
export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  // Stato per la lingua corrente (default: italiano)
  const [language, setLanguage] = useState<LanguageCode>('it');
  // Stato per le traduzioni
  const [translations, setTranslations] = useState<Record<string, string>>({});

  // Carica le traduzioni quando cambia la lingua
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        // Importa il file di traduzione in base alla lingua selezionata
        const translationModule = await import(`../translations/${language}.ts`);
        setTranslations(translationModule.default);
      } catch (error) {
        console.error(`Failed to load translations for ${language}:`, error);
        // Fallback alle traduzioni italiane se quelle richieste non sono disponibili
        if (language !== 'it') {
          const fallbackModule = await import('../translations/it.ts');
          setTranslations(fallbackModule.default);
        }
      }
    };

    loadTranslations();
  }, [language]);

  // Funzione per ottenere la traduzione di una chiave
  const t = (key: string): string => {
    return translations[key] || key;
  };

  // Salva la lingua scelta nel localStorage
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Carica la lingua dal localStorage all'avvio
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && ['it', 'en', 'fr', 'de'].includes(savedLanguage)) {
      setLanguage(savedLanguage as LanguageCode);
    } else {
      // Rileva la lingua del browser se non c'è una preferenza salvata
      const browserLanguage = navigator.language.split('-')[0];
      if (['it', 'en', 'fr', 'de'].includes(browserLanguage)) {
        setLanguage(browserLanguage as LanguageCode);
      }
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};