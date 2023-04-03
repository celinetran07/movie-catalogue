import { useState, useEffect, Fragment } from 'react';
import MovieCard from './MovieCard';
import '../Styles/Carousel.scss';

/**
 * This is a function which allows to put all the movies into a carousel for it to be displayed
 * @param {*} param0 
 * @returns 
 * @author Mate
 */
function Carousel({ movies, show }) {
    //Index for tracking movies
    const [currentIndex, setCurrentIndex] = useState(0);
    const [length, setLength] = useState(movies.length);

    //Variables for looping and transitions
    const [transitionOn, setTransitionOn] = useState(true);

    const [touchPosition, setTouchPosition] = useState(null);

    /**
    * Setting the length to be the length of the array of the movies
    */
    useEffect(() => {
        setLength(movies.length);
    }, [movies]);

    /**
     * Function that handles the touching of the carousel
     * @param {*} e 
     */
    const handleTouch = (e) => {
        const touchHeld = e.touches[0].clientX;
        setTouchPosition(touchHeld);
    }

    /**
     * Function that handles the swiping of the carousel
     * @param {*} e 
     * @returns 
     */
    const handleTouchSwipe = (e) => {
        const touchHeld = touchPosition;
        if (touchHeld === null) {
            return;
        }
        const currentMove = e.touches[0].clientX;
        const newCurrentMove = touchHeld - currentMove;
        if (newCurrentMove > 5) {
            next();
        }
        if (newCurrentMove < -5) {
            prev();
        }
        setTouchPosition(null);
    }


    /**
     * function that when pressing the right button will display the next 6 movies
     */
    const next = () => {
        if (currentIndex < (length - show)) {
            setCurrentIndex(prevState => prevState + 1);
        }
    }
    /**
     * function that when pressing left button will display 6 previous movies
     */
    const prev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prevState => prevState - 1);
        }
    }

    return (
        <section className="carousel-container">
            <article className='carousel-wrapper'>
                {
                    currentIndex > 0 &&
                    <button className='left-arrow' onClick={prev}> &lt; </button>
                }
                <div className='carousel-content-wrapper' onTouchStart={handleTouch} onTouchMove={handleTouchSwipe}>
                    <div className={`carousel-content show-${show}`} style={{ transform: `translateX(-${currentIndex * (100 / show)}%)`, transition: !transitionOn ? 'none' : undefined }}
                    >
                        {movies.map((image, index) => <Fragment key={index}><MovieCard movie={image} /></Fragment>)}

                    </div>
                </div>
                {
                    (currentIndex < (length - show)) &&
                    <button className='right-arrow' onClick={next}> &gt; </button>
                }
            </article>
        </section>
    );
}
export default Carousel;