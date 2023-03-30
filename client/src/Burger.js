import React from 'react';
import {bubble as Menu} from 'react-burger-menu';
import MovieFilter from './components/MovieFilter';
import MoviesSortedByVotes from './components/MoviesSortedByVotes';
import MoviesSortedByTitles from './components/MoviesSortedByTitles';
import './Styles/Burger.scss';

function Burger(){
    return(
        <Menu>
            <section className='filter'>
                <MovieFilter />
            </section>
            <section className='sort-votes'>
                <MoviesSortedByVotes />
            </section>
            <section className='sort-titles'>
                <MoviesSortedByTitles />
            </section>
        </Menu>
    );

}
export default Burger;