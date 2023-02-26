import { useState, useEffect, useRef } from 'react';
import HoverOver  from './HoverOver';
import DetailsHover from "./DetailsHover";
import './MovieCard.css';

function MovieCard({movie}){
    const dropdownRef = useRef(null);
    const [isMovieDropDown, setMovieDropDown] = useState(false);
    
    
    const closeHoverMenu = () => {
        setMovieDropDown(false);
    };

    HoverOver(dropdownRef, closeHoverMenu);

    return(
        <div className="MovieCard">
            <div className="MovieImage" ref={dropdownRef}>
                <img src={movie.imageUrl} alt={movie.title} onMouseOver={() => setMovieDropDown(true)} />
                {/* {isMovieDropDown &&<DetailsHover movieInfo={movie}/>} */}
            </div>
            <div className="MovieTitle">
                <p> {movie.title}</p>
            </div>
        </div>
    );
}

export default MovieCard;