import { useState, useEffect, useRef } from 'react';
import HoverOver  from './HoverOver';
import DetailsHover from "./DetailsHover";
import './MovieCard.css';
import MovieDetails from "./components/MovieDetails.js"

function MovieCard({movie}){
    const dropdownRef = useRef(null);
    const [isMovieDropDown, setMovieDropDown] = useState(false);
    const [isShown, setIsShown] = useState(false);
    
    const closeHoverMenu = () => {
        setMovieDropDown(false);
    };

    HoverOver(dropdownRef, closeHoverMenu);

    const showDetails = (event) => {  
        setIsShown(true);
    }
    
    const closeDetails = (event) => {
        setIsShown(false);
    }    
    

    return(
        <div className="MovieCard">
            <div className="MovieImage" ref={dropdownRef}>
                <img src={movie.imageUrl} alt="movie poster" onMouseOver={() => setMovieDropDown(true)} onClick={ e=> showDetails(e)}/>
                {/* {isMovieDropDown &&<DetailsHover movieInfo={movie}/>} */}
            </div>
            {isShown && <MovieDetails id={movie._id} closeDetails={closeDetails} />} 
        </div>
    );
}

export default MovieCard;