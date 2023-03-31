import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';


/**
 * This file is used for all static translation
 * It translates the headings, titles etc to 4 languages: English, French, Russian and Armenian
 * @author Amina Turdalieva
 */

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
            sortTitle: 'Sort By Title A-Z', 
            sortVotes: 'Sort By Votes', 
            home:'Home', 
            watchlist: 'Watchlist', 
            ratings: 'Average user rating',
            addToWatchlist: 'Add to WatchList',
            noRatings: 'No users ratings yet',
            movies: 'Movies',
            noMovies: 'No Movies Found',
            noMoviesWatchlist: 'No movies in your watchlist, add some!',
            searchResults: 'Search Results',
            myWatchList: 'My WatchList'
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
            sortTitle: 'Trier Par Titre A-Z',
            sortVotes: 'Trier Par Votes', 
            home:'Accueil', 
            watchlist: 'À regarder', 
            ratings: 'Note moyenne des utilisateurs',
            addToWatchlist: 'Ajouter à la liste de suivi',
            noRatings: "Aucun avis d'utilisateur pour le moment",
            movies: 'Films',
            noMovies: 'Aucun film trouvé',
            noMoviesWatchlist: 'Aucun film dans votre liste de suivi, ajoutez-en!',
            searchResults: 'Résultats de recherche',
            myWatchList: 'Ma liste'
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
            sortTitle: 'Сортировать по названию A-Z',
            sortVotes: 'Сортировать по голосам',
            home:'Домашняя страница', 
            watchlist: 'Cмотреть', 
            ratings: 'Средний рейтинг пользователей',
            noRatings: 'Оценок пользователей пока нет',
            addToWatchlist: 'Добавить в список наблюдения',
            movies: 'Кино',
            noMovies: 'Фильмы не найдены',
            noMoviesWatchlist: 'В вашем списке просмотра нет фильмов, добавьте!',
            searchResults: 'результаты поиска',
            myWatchList: 'Мой список для просмотра'

          }
        }
      },   
      ar: {
        translation: {
          description: {
            hello: 'Բարեւ',
            search: 'Որոնում',
            welcome: 'Բարի գալուստ', 
            logout: 'Դուրս գալ', 
            test: 'Փորձարկումը պաշտպանված է',
            title: 'Կոչում', 
            release: 'Թողարկման ամսաթիվ',
            overview: 'Ընդհանուր ակնարկ', 
            vote: 'Քվեարկության միջինը', 
            genre: 'Ժանրեր', 
            sortTitle: 'Դասավորել ըստ վերնագրի A-Z', 
            sortVotes: 'Դասավորել ըստ ձայների', 
            home:'տուն', 
            watchlist: 'Դիտացանկ', 
            ratings: 'Օգտագործողի միջին գնահատականը',
            addToWatchlist: 'Ավելացնել Էջանիշ',
            noRatings: 'դեռեւս ոչ մի օգտագործողի վարկանիշ',
            movies: 'Կինո',
            noMovies: 'Ֆիլմեր չեն գտնվել',
            noMoviesWatchlist: 'Ձեր ժամացույցների ցանկում ֆիլմեր չկան, ավելացրեք!',
            searchResults: 'որոնման արդյունքներ',
            myWatchList: 'Իմ ցուցակը դիտելու համար'
          }
        }
      },   
    }
  });

export default i18n;