import {useState, useEffect} from 'react';
import MovieCard from './MovieCard';

function Carousel(){
    const [movies, setMovies] = useState([]);
    const fetchData = async() => {
        const response = await fetch();
        const data = await response.json();

        setMovies = (data.Search);
    }
    const [currentIndex, setCurrentIndex] = useState(0);
    const [length, setLength] = useState(movies.length)
    return(
        <div className="carousel-container">
            <div className='carousel-wrapper'>
                <button className='left-arrow'> &lt; </button>
                <div className='carousel-content-wrapper'>
                    <div className='carousel-content'>
                    <MovieCard />
                    </div>                
                </div>
                <button className='right-arrow'> &gt; </button>
            </div>
        </div>
    );
}

export default Carousel;