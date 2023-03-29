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
                        sortVotes: 'Sort By Votes',
                        home: 'Home',
                        watchlist: 'Watchlist',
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
                        sortTitle: 'Trier Par Titre a-z',
                        sortVotes: 'Trier Par Votes',
                        home: 'Accueil',
                        watchlist: 'À regarder',
                        movies: 'Films',
                        noMovies: 'Aucun film trouvé',
                        noMoviesWatchlist: 'Aucun film dans votre liste de suivi, ajoutez-en!',
                        searchResults: 'Résultats de recherche',
                        myWatchList: 'Ma liste à regarder'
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
                        sortVotes: 'Сортировать по голосам',
                        home: 'Домашняя страница',
                        watchlist: 'Cмотреть',
                        movies: 'Кино',
                        noMovies: 'Фильмы не найдены',
                        noMoviesWatchlist: 'В вашем списке просмотра нет фильмов, добавьте!',
                        searchResults: 'результаты поиска',
                        myWatchList: 'Мой список для просмотра'
                    }
                }
            },
        }
    });

export default i18n;