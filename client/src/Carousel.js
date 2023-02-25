import { useState, useEffect } from 'react';
import MovieCard from './MovieCard';

function Carousel(props) {
    const {movies, show} = props;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [length, setLength] = useState(movies.length);
    const [touchPosition, setTouchPosition] = useState(null)
    const handleTouch = (e) => {
        const touchHeld = e.touches[0].clientX
        setTouchPosition(touchHeld)
    }
    const handleTouchSwipe = (e) => {
        const touchHeld = touchPosition
        if (touchHeld === null) {
            return
        }
        const currentMove = e.touches[0].clientX
        const newCurrentMove = touchHeld - currentMove
        if (currentMove > 5) {
            next()
        }
        if (diff < -5) {
            prev()
        }
        setTouchPosition(null)
    }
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
                <div className='carousel-content-wrapper' onTouchStart={handleTouch} onTouchMove={handleTouchSwipe}>
                    <div className={`carousel-content show-${show}`} style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {movies.map((movie) => (<MovieCard movie={movie} />))}
                    </div>
                </div>
                {
                    currentIndex < (length - show) &&
                    <button className='right-arrow' onClick={next}> &gt; </button>
                }
            </div>
        </div>
    );
}

const next = () => {
    if (currentIndex < (length - show)) {
        setCurrentIndex(prevState => prevState + 1);
    }
}

const prev = () => {
    if (currentIndex > 0) {
        setCurrentIndex(prevState => prevState - 1);
    }
}
export default Carousel;