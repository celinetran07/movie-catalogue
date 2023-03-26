import MovieCard from "../MovieCard";
import { useLocation } from "react-router";
import "../Styles/SearchResults.scss";
import { Fragment, useEffect } from "react";

/**
 * This will render a react page containing the results from the search bar.
 * @returns React App Component containing all movie cards found from the user's search.
 * @author Celine Tran
 */
function SearchResults() {
  const location = useLocation();
  const movies = location.state?.movies;

  useEffect(() => {
    document.title = "Movie Search";
  }, []);

  return (
    <main role="main" className="movie-page">
      <header>
        <h1>Search Results</h1>
      </header>
      <section className="movie-grid">
        {movies.length > 0 ? (
          <>
            {Object.keys(movies).map((movie, index) => (
              <article key={index}>
                <MovieCard movie={movies[movie]} />
              </article>
            ))}
          </>
        ) : (
          <h2 className="no-movies">No Movies Found</h2>
        )}
      </section>
    </main>
  );
}

export default SearchResults;
