import { useState, useRef } from "react";
import HoverOver from "./HoverOver";
import "./MovieCard.css";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const dropdownRef = useRef(null);
  const [, setMovieDropDown] = useState(false);
  const closeHoverMenu = () => {
    setMovieDropDown(false);
  };

  HoverOver(dropdownRef, closeHoverMenu);

  return (
    <article className="MovieCard">
      <figure className="MovieImage" ref={dropdownRef}>
        {/* {isMovieDropDown &&<DetailsHover movieInfo={movie}/>} */}
        <Link to="/details" state={{ id: movie._id, }}>
          <img
            src={movie.imageUrl}
            alt="movie poster"
            onMouseOver={() => setMovieDropDown(true)}
          />
        </Link>
      </figure>
    </article>
  );
}

export default MovieCard;
