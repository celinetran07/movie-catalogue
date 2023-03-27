import { useLocation } from "react-router";
import "../Styles/Results.scss";
import React, { useEffect } from "react";
import MovieCard from "../MovieCard";

/**
 * This will render a react page containing the results from MoviesSortedByVotes or MoviesSortedByTitles.
 * @returns React App Component containing all movie cards sorted in the appropriate way accrording to the sortType.
 * @author Celine Tran
 */
function MovieSortedResults() {
  const location = useLocation();
  const movies = location.state?.movies;
  const sort = location.state?.sort;
  const sortType = location.state?.sortType;

  useEffect(() => {
    document.title = sort;
  }, []);

  return (
    <main role="main" className="movie-page">
      <header>
        <h1>{sort}</h1>
      </header>
      <section className="movie-grid">
        {Object.keys(movies).map((image, index) => (
          <article key={index}>
            <MovieCard movie={movies[image]} />
            {sortType === "title" ? (
                <p> Title {movies[image].title}</p>
            ) : (
              <p> Vote Average {movies[image].vote_average}</p>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}

export default MovieSortedResults;
