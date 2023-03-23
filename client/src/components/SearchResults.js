import MovieCard from "../MovieCard";
import { useLocation } from "react-router";
import "../SearchBar.css";
import {Helmet} from "react-helmet";

/**
 * This will render a react page containing the results from the search bar.
 * @returns React App Component containing all movie cards found from the user's search.
 * @author Celine Tran
 */
function SearchResults() { 
  
  const location = useLocation();
  const movies = location.state?.movies;

  return (
    
    <div className="movie-page">
      <Helmet>
                <meta charSet="utf-8" />
        <title>Movie Search Results</title>
      </Helmet>
      <div className="container">
        <div className="header">
          <h1>Search Results</h1>
        </div>
        {movies.length > 0 ? (
          <div className="movie-grid">
            {Object.keys(movies).map((movie, index) => (
              <div key={index}>
                <MovieCard movie={movies[movie]} />
              </div>
            ))}
          </div>
        ) : (
          <h2 className="no-movies">No Movies Found</h2>
        )}
      </div>
      </div>
  );
}

export default SearchResults;
