import { useState, useRef, useEffect } from "react";
import placeholder from "./images/poster-placeholder.webp";
import HoverOver from "./HoverOver";
import "./MovieCard.css";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  // Use smaller image for the card images.
  const imageWidth = "w154"
  const dropdownRef = useRef(null);
  const [, setMovieDropDown] = useState(false);
  const closeHoverMenu = () => {
    setMovieDropDown(false);
  };

  HoverOver(dropdownRef, closeHoverMenu);

  // Code for Intersection Observer.
  const cardRef = useRef(null);
  const [ isVisible, setIsVisible ] = useState(false);

  // Options for the Intersection Observer.
  let options = {
    rootMargin: "50px 0px 50px 0px",
  };

  // Callback that is used when a movie card comes into view.
  const callback = (movieCards) => {
    options = options;
    const [ movieCard ] = movieCards;
    setIsVisible(movieCard.isIntersecting);
  };
  
  // useEffect for loading the images when they come into the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(callback, options);
    if (cardRef.current)
      observer.observe(cardRef.current);
    // Cleanup function returned.
    return () => {
      if (cardRef.current)
        observer.unobserve(cardRef.current)
    }
  }, [cardRef, options]);

  return (
    <article className="MovieCard">
      <figure className="MovieImage" ref={dropdownRef}>
        {/* {isMovieDropDown &&<DetailsHover movieInfo={movie}/>} */}
        <Link to="/details" state={{ id: movie._id, }}>
          <img
            src={isVisible ? movie.imageUrl.replace("original", imageWidth) : placeholder}
            alt="movie poster"
            onMouseOver={() => setMovieDropDown(true)}
            ref={cardRef}
          />
        </Link>
      </figure>
    </article>
  );
}

export default MovieCard;
