import React from 'react';
import SearchMovie from './SearchBar';
import MovieFilter from './components/MovieFilter';
import MoviesSortedByVotes from './components/MoviesSortedByVotes';
import MoviesSortedByTitles from './components/MoviesSortedByTitles';

function Nav() {
    return (
        <div>
            <div>
                <SearchMovie />
            </div>
            <div>
                <MovieFilter />
            </div>
            <div>
                <MoviesSortedByVotes />
            </div>
            <div>
                <MoviesSortedByTitles />
            </div>
        </div>
    );
}
export default Nav;