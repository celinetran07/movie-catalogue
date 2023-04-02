import "./MovieCard.css";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {

  return (
    <article className="MovieCard">
      <figure className="MovieImage">
        
        <Link to="/details" state={{ id: movie._id }}>
          <img
            src={movie.imageUrl}
            alt="movie poster"
          />
        </Link>
      </figure>
    </article>
  );
}

export default MovieCard;
