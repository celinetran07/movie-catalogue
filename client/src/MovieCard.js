import { useState, useEffect, useRef } from "react";
import HoverOver from "./HoverOver";
import DetailsHover from "./DetailsHover";
import './MovieCard.css';
import { Link } from 'react-router-dom';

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

    return(
        <div className="MovieCard">
            <div className="MovieImage" ref={dropdownRef}> 
                {/* {isMovieDropDown &&<DetailsHover movieInfo={movie}/>} */}
                <Link to='/details' state={{id : movie._id}}>
                    <img src={movie.imageUrl} alt="movie poster" onMouseOver={() => setMovieDropDown(true)}/>
                </Link>
            </div>
        </div>
    );
}

export default MovieCard;
