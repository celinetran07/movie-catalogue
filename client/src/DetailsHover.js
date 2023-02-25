import React from 'react';

const DetailsHover = ({ movie }) => {
    return (
        <div className="DetailsHover">
            <div>
                <p> {movie.title} </p>
                <h4> {movie.release_date} </h4>
            </div>
            <div> <p> {movie.overview} </p></div>
            <div>
                <span> {movie.vote_average} </span>
            </div>
        </div>
    );
}

export default DetailsHover;