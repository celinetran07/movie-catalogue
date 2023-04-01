import React from 'react';
import {bubble as Menu} from 'react-burger-menu';
import MovieFilter from './components/MovieFilter';
import MoviesSortedByVotes from './components/MoviesSortedByVotes';
import MoviesSortedByTitles from './components/MoviesSortedByTitles';
import './Styles/Burger.scss';
import { useTranslation } from 'react-i18next';


function Burger() {
    const { t } = useTranslation();
    return(
        <Menu>
             <h4 className='title'>{t('description.sortBy')}</h4>
             <div className='sort-votes'>
                <MoviesSortedByVotes />
            </div>
            <div className='sort-titles'>
                <MoviesSortedByTitles />
            </div>
            <div className='filter'>
                <h4 className='title'>{t('description.genre')}</h4>
                <MovieFilter />
            </div>
        </Menu>
    );

}
export default Burger;