import {useState, useEffect} from 'react';

const DetailsHover = ({ movieInfo }) => {
    const [movieAdditionalInfo, setMovieAdditionalInfo] = useState();
    const API_URL = "http://localhost:8080/movies/movies/";
    const fetchMoviesInfo = async () => {
        try {
            const response = await fetch("http://localhost:8080/movies/movies/The Batman");
            console.log(response.json());
            const data = await response.json();
            console.log(data);
            setMovieAdditionalInfo(data);
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        fetchMoviesInfo();
    },[]);
    return (
        <div className="DetailsHover">
            <div>
                <h4> {movieAdditionalInfo.release_date} </h4>
            </div>
            <div> <p> {movieAdditionalInfo.overview} </p></div>
            <div>
                <span> {movieAdditionalInfo.vote_average} </span>
            </div>
        </div>
    );
}

export default DetailsHover;