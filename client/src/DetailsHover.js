import React from 'react';

const DetailsHover = ({ movie }) => {
    return (
        <div className="DetailsHover">
            <div>
                <p> {movie.Title} </p>
                <h4> {movie.Year} </h4>
            </div>
            <div> <p> {movie.Description} </p></div>
            <div>
                <span> {movie.rating} </span>
            </div>
        </div>
    );
}

export default DetailsHover;