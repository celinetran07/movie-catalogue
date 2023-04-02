import { useLocation } from "react-router";
import "../Styles/Results.scss";
import React, { useEffect } from "react";
import MovieCard from "../MovieCard";
import { useTranslation } from 'react-i18next';

/**
 * This will render a react page containing the results from MoviesSortedByVotes or MoviesSortedByTitles.
 * @returns React App Component containing all movie cards sorted in the appropriate way accrording to the sortType.
 * @author Celine Tran
 */
function MovieSortedResults(props) {
  const location = useLocation();
  const movies = location.state?.movies;
  const sort = location.state?.sort;
  const sortType = location.state?.sortType;
  const { t } = useTranslation();

  useEffect(() => {
    document.title = sort;
  },);

  return (
    <article className={`movie-page ${props.colorTheme}`}>
      <header>
        <h1 className={`heading-color ${props.colorTheme}`}>{sort}</h1>
      </header>
      <main className="movie-grid">
        {Object.keys(movies).map((image, index) => (
          <section key={index}>
            <MovieCard movie={movies[image]} />
            {sortType === "title" ? (
              <p> {t('description.title')}: {movies[image].title}</p>
            ) : (
              <p>  {t('description.vote')}: {movies[image].vote_average}</p>
            )}
          </section>
        ))}
      </main>
    </article>
  );
}

export default MovieSortedResults;
