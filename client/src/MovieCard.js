import { useState, useEffect, useRef } from "react";
import HoverOver from "./HoverOver";
import DetailsHover from "./DetailsHover";
import "./MovieCard.css";
import MovieDetails from "./components/MovieDetails.js";

function MovieCard({ movie }) {
  const dropdownRef = useRef(null);
  const [isMovieDropDown, setMovieDropDown] = useState(false);
  const [isShown, setIsShown] = useState(false);
  console.log("image url:" + movie.imageUrl);
  console.log("title:"+movie.title);
  const closeHoverMenu = () => {
    setMovieDropDown(false);
  };

  HoverOver(dropdownRef, closeHoverMenu);

  const showDetails = (event) => {
    event.preventDefault();
    setIsShown(true);
  };

  const closeDetails = (event) => {
    event.preventDefault(); 
    setIsShown(false);
  };

    return(
        <div className="MovieCard">
            <div className="MovieImage" ref={dropdownRef}>
                <img src={movie.imageUrl} alt="movie poster" onMouseOver={() => setMovieDropDown(true)} />
                {/* {isMovieDropDown &&<DetailsHover movieInfo={movie}/>} */}
                <button onClick={ e=> showDetails(e)}> See more details ... </button>
            </div>
            {isShown && <MovieDetails title={movie.title} closeDetails={closeDetails} />} 
        </div>
    );
}

export default MovieCard;
