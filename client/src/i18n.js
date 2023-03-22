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
            hello: 'Hello',
            search: 'Search',
            welcome: 'Welcome', 
            logout: 'Logout', 
            test: 'Test Protected',
            title: 'Title', 
            release: 'Release Date',
            overview: 'Overview', 
            vote: 'Vote average', 
            genre: 'Genres', 
            sortTitle: 'Sort By Title a-z', 
            sortVotes: 'Sort By Votes'
          }
        }
      },
      fr: {
        translation: {
          description: {
            hello: 'Bonjour',
            search: 'Recherche', 
            welcome: 'Bienvenue', 
            logout: 'Déconnexion', 
            test: 'Test protégé', 
            title: 'Titre', 
            release: 'Date de sortie',
            overview: 'Aperçu',
            vote: 'Moyenne des votes', 
            genre: 'Genre', 
            sortTitle: 'Trier Par Titre a-z',
            sortVotes: 'Trier Par Votes'
          }
        }
      }, 
      ru: {
        translation: {
          description: {
            hello: 'Привет',
            search: 'Поиск', 
            welcome: 'Добро пожаловать', 
            logout: 'Выйти', 
            test: 'Тест защищен', 
            title: 'Название', 
            release: 'Дата выпуска',
            overview: 'Обзор',
            vote: 'Средний балл', 
            genre: 'Жанр', 
            sortTitle: 'Сортировать по названию а-я',
            sortVotes: 'Сортировать по голосам'
          }
        }
      },       
    }
  });

export default i18n;