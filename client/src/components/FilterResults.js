import { useLocation } from "react-router";
import "../Styles/FilterResults.scss";
import { Fragment, useEffect } from "react";
import Carousel from '../Carousel';

/**
 * This will render a react page containing the results from the MovieFilter.
 * @returns React App Component containing all movie cards in carousels according to the chosen genre.
 * @author Celine Tran
 */
function FilterResults() {
  const location = useLocation();
	const movies = location.state?.movies;
	const genre = location.state?.genre;
	const genreCapialized = genre.toString().charAt(0).toUpperCase() + genre.toString().slice(1);

  useEffect(() => {
    document.title = genreCapialized;
  }, []);

	return (
		<section className="content">
        <header>
        <h1>{genreCapialized} Movies</h1>
      </header>
        <div className="carousel-holder">      
        {movies.map((movieArray, index) => (
          <Fragment key={index}>
            <Carousel movies={movieArray} show={6} infiniteLoop={true} />
          </Fragment>
        ))}
          </div>
      </section>
  );
}

export default FilterResults;
