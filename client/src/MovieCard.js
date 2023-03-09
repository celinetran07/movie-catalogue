import { useState, useEffect, useRef } from 'react';
import HoverOver  from './HoverOver';
import DetailsHover from "./DetailsHover";
import './MovieCard.css';
import MovieDetails from "./components/MovieDetails.js";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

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
            {isShown && 
            <BrowserRouter>
            <Routes>
              {/* <Route exact path='*' element={<ul>
                  <br />
                  <li>
                    <Link target='_blank'>
                      Open First Component
                    </Link>
                  </li>
                  <br />
                </ul>}>
              </Route> */}
              <Route path='*' target='_blank' element={<MovieDetails id={movie._id} closeDetails={closeDetails} />}></Route>
            </Routes>
          </BrowserRouter>} 
        </div>
    );
}

export default MovieCard;