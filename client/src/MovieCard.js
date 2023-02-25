import { useState, useEffect, useRef } from 'react';
import HoverOver  from './HoverOver';
import DetailsHover from "./DetailsHover";

function MovieCard({movie}){
    const dropdownRef = useRef(null);
    const [isMovieDropDown, setMovieDropDown] = useState(false);
    const [movieAdditionalInfo, setMovieAdditionalInfo] = useState([]);
    const fetchMoviesInfo = async () => {
    let response = await fetch("http://localhost:8080/movies/movies/:"`${movie.title}`);
    let data = await response.json();
    setMovieAdditionalInfo(data);
    }
    useEffect(() => {
        fetchMoviesInfo();
    }, []);
    
    const closeHoverMenu = () => {
        setMovieDropDown(false);
    };

    HoverOver(dropdownRef, closeHoverMenu);

    return(
        <div className="MovieCard">
            <div className="MovieImage" ref={dropdownRef}>
                <img src={movie.imageUrl !== 'N/A'} alt={movie.title} onMouseOver={() => setMovieDropDown(true)} />
                {isMovieDropDown && <DetailsHover movie={movieAdditionalInfo}/>}
            </div>
            <div className="MovieTitle">
                <p> {movie.title}</p>
            </div>
        </div>
    );
}

export default MovieCard;