import { useLocation } from "react-router";
import { Fragment, useEffect } from "react";
import Carousel from "../Carousel";
import '../Styles/FilterResults.scss';

/**
 * This will render a react page containing the results from the MovieFilter API.
 * @returns React App Component containing all movie cards in carousels according to the chosen genre.
 * @author Celine Tran
 */
function FilterResults(props) {
  const location = useLocation();
  const movies = location.state?.movies;
  const genre = location.state?.genre;
  const genreCapialized =
    genre.toString().charAt(0).toUpperCase() + genre.toString().slice(1);

  useEffect(() => {
    document.title = genreCapialized;
  });

  return (
    <article className={`filtered-page ${props.colorTheme}`}>
      <header>
        <h1>{genreCapialized}</h1>
      </header>
      <main className="carousel-holder">
        {movies.map((movieArray, index) => (
          <Fragment key={index}>
            <Carousel movies={movieArray} show={6} infiniteLoop={true} />
          </Fragment>
        ))}
      </main>
    </article>
  );
}

export default FilterResults;
