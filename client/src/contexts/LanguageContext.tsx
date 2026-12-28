import { createContext, useState, useContext, useEffect, ReactNode } from 'react';

// Dizionari di traduzioni
import itTranslations from '../translations/it';
import enTranslations from '../translations/en';
import frTranslations from '../translations/fr';
import deTranslations from '../translations/de';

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

// Mappa delle traduzioni per ogni lingua
const translationMap = {
  it: itTranslations,
  en: enTranslations,
  fr: frTranslations,
  de: deTranslations
};

// Props per il provider
interface LanguageProviderProps {
  children: ReactNode;
}

// Provider del contesto della lingua
export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  // Stato per la lingua corrente (default: italiano)
  const [language, setLanguage] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'it';
    const savedLanguage = window.localStorage.getItem('language');
    if (savedLanguage && ['it', 'en', 'fr', 'de'].includes(savedLanguage)) {
      return savedLanguage as LanguageCode;
    }
    const browserLanguage = window.navigator.language.split('-')[0];
    return ['it', 'en', 'fr', 'de'].includes(browserLanguage)
      ? browserLanguage as LanguageCode
      : 'it';
  });
  // Stato per le traduzioni
  const [translations, setTranslations] = useState<Record<string, string>>(translationMap.it);

  // Mantiene coerente la lingua dichiarata nel documento con quella selezionata.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Aggiorna le traduzioni quando cambia la lingua
  useEffect(() => {
    setTranslations(translationMap[language] || translationMap.it);
  }, [language]);

  // Funzione per ottenere la traduzione di una chiave
  const t = (key: string): string => {
    return translations[key] || key;
  };

  // Salva la lingua scelta nel localStorage
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // La preferenza viene caricata prima dell'effetto di persistenza, evitando che il valore iniziale sovrascriva la scelta salvata.

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};