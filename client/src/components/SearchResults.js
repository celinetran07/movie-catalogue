import MovieCard from "./MovieCard";
import { useLocation } from "react-router";
import "../Styles/Results.scss";
import { useEffect } from "react";
import { useTranslation } from 'react-i18next';

/**
 * This will render a react page containing the results from the search bar.
 * @returns React App Component containing all movie cards found from the user's search.
 * @author Celine Tran
 */
function SearchResults(props) {
  const location = useLocation();
  const movies = location.state?.movies;
  const { t } = useTranslation();
  useEffect(() => {
    document.title = "Movie Search";
  }, []);

  return (
    <article role="main" className={`movie-page ${props.colorTheme}`}>
      <header>
        <h1>{t('description.searchResults')}</h1>
      </header>
      <main className="movie-grid">
        {movies.length > 0 ? (
          <>
            {Object.keys(movies).map((movie, index) => (
              <article key={index}>
                <MovieCard movie={movies[movie]} />
              </article>
            ))}
          </>
        ) : (
          <h2 className="no-movies">{t('description.noMovies')}</h2>
        )}
      </main>
    </article>
  );
}

export default SearchResults;
