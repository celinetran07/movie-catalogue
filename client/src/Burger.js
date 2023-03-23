import React from 'react';
import {bubble as Menu} from 'react-burger-menu';
import MovieFilter from './components/MovieFilter';
import MoviesSortedByVotes from './components/MoviesSortedByVotes';
import MoviesSortedByTitles from './components/MoviesSortedByTitles';
import './Styles/Burger.scss';

function Burger(){
    return(
        <Menu>
            <div className='filter'>
                <MovieFilter />
            </div>
            <div className='sort-votes'>
                <MoviesSortedByVotes />
            </div>
            <div className='sort-titles'>
                <MoviesSortedByTitles />
            </div>
        </Menu>
    );

}
export default Burger;