import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, 
    },
    resources: {
      en: {
        translation: {
          description: {
            part1: 'Hello',
            part2: 'Search',
            part3: 'Welcome', 
            part4: 'Logout', 
            part5: 'Test Protected',
          }
        }
      },
      fr: {
        translation: {
          description: {
            part1: 'Bonjour',
            part2: 'Recherche', 
            part3: 'Bienvenue', 
            part4: 'Déconnection', 
            part5: 'Test protégé'
          }
        }
      },    
    }
  });

export default i18n;