import { useState, useEffect, Fragment } from 'react';
import MovieCard from './MovieCard';
import './Carousel.css';

function Carousel({movies, show, infiniteLoop}) {
    //Index for tracking movies
    const [currentIndex, setCurrentIndex] = useState(0);
    const [length, setLength] = useState(movies.length);

    //Variables for looping and transitions
    const [isRepeating, setIsRepeating] = useState(infiniteLoop && movies.length > show);
    const [transitionOn, setTransitionOn] = useState(true);

    const [touchPosition, setTouchPosition] = useState(null);

    /**
    * Setting the length to be the length of the array of the movies
    */
   useEffect(() => {
        setLength(movies.length);
        setIsRepeating(infiniteLoop && Object.keys(movies).length > show);
    }, [movies, infiniteLoop, show]);

    useEffect(() => {
        if (isRepeating) {
            if (currentIndex === show || currentIndex === length) {
                setTransitionOn(true);
            }
        }
    }, [currentIndex, isRepeating, show, length]);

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
     * Function which handles the transitioning
     */
    const handleTransition = () => {
        if (isRepeating) {
            if (currentIndex === 0) {
                setTransitionOn(false);
                setCurrentIndex(length);
            } else if (currentIndex === length + show) {
                setTransitionOn(false);
                setCurrentIndex(show);
            }
        }
    }

    const renderExtraPrev = () => {
        let output = [];
        for (let index = 0; index < show; index++) {
            output.push(movies[length - 1 - index]);
        }
        output.reverse();
        //return output;
    }

    const renderExtraNext = () => {
        let output = [];
        for (let index = 0; index < show; index++) {
            output.push(movies[index]);
        }
        //return output;
    }
    
    /**
     * function that when pressing the right button will display the next 6 movies
     */
    const next = () => {
        if (isRepeating || currentIndex < (length - show)) {
            setCurrentIndex(prevState => prevState + 1);
        }
    }
    /**
     * function that when pressing left button will display 6 previous movies
     */
    const prev = () => {
        if (isRepeating || currentIndex > 0) {
            setCurrentIndex(prevState => prevState - 1);
        }
    }

    return (
        <section className="carousel-container">
            <article className='carousel-wrapper'>
                {
                    (isRepeating || currentIndex > 0) &&
                    <button className='left-arrow' onClick={prev}> &lt; </button>
                }
                 <div className='carousel-content-wrapper' onTouchStart={handleTouch} onTouchMove={handleTouchSwipe}>
                     <div className={`carousel-content show-${show}`} style={{ transform: `translateX(-${currentIndex * 100}%)`, transition: !transitionOn ? 'none' : undefined }}
                        onTransitionEnd={() => handleTransition()}> 
                        {
                            (length > show && isRepeating) &&
                            renderExtraPrev()
                        }
                        { movies.map((image,index) => <Fragment key={index}><MovieCard movie={image} /></Fragment>)}
                        {
                           (length > show && isRepeating) &&
                           renderExtraNext()
                        }
                    </div>
                </div>
                {
                    (isRepeating || currentIndex < (length - show)) &&
                    <button className='right-arrow' onClick={next}> &gt; </button>
                }
            </article>
        </section>
    );
}
export default Carousel;