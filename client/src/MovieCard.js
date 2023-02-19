import { useState, useEffect, useRef } from React;
import { HoverOver } from './HoverOver';

function MovieCard(){
    const [movie, setMovie] = useState();
    const dropdownRef = useRef(null);
    const [isMovieDropDown, setMovieDropDown] = useState(false);
    const closeHoverMenu = () => {
        setMovieDropDown(false);
    };
    HoverOver(dropdownRef, closeHoverMenu);

    return(
        <div className="MovieCard">
            <div className="MovieImage" ref={dropdownRef}>
                <img src={movie.Poster !== 'N/A'} alt={movie.Title} onMouseOver={() => setMovieDropDown(true)} />
                {isMovieDropDown && <DetailsHover />}
            </div>
            <div className="MovieTitle">
                <p> {movie.title}</p>
            </div>
        </div>
    );
}

export default MovieCard;