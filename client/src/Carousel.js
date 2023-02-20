import { useState, useEffect } from 'react';
import MovieCard from './MovieCard';

function Carousel() {
    const [movies, setMovies] = useState([]);
    const fetchData = async () => {
        const response = await fetch();
        const data = await response.json();

        setMovies = (data.Search);
    }
    const [currentIndex, setCurrentIndex] = useState(0);
    const [length, setLength] = useState(movies.length);
    useEffect(() => {
        fetchData();
        setLength(movies.length);
    }, [movies]);
    return (
        <div className="carousel-container">
            <div className='carousel-wrapper'>
                {
                    currentIndex > 0 &&
                    <button className='left-arrow' onClick={prev}> &lt; </button>
                }
                <div className='carousel-content-wrapper'>
                    <div className='carousel-content' style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {movies.map((movie) => (<MovieCard movie={movie} />))}
                    </div>
                </div>
                {
                    currentIndex < (length - 1) &&
                    <button className='right-arrow' onClick={next}> &gt; </button>
                }
            </div>
        </div>
    );
}

const next = () => {
    if (currentIndex < (length - 1)) {
        setCurrentIndex(prevState => prevState + 1);
    }
}

const prev = () => {
    if (currentIndex > 0) {
        setCurrentIndex(prevState => prevState - 1);
    }
}
export default Carousel;