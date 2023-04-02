import React from 'react';
import { push as Menu } from 'react-burger-menu';
import MovieFilter from './components/MovieFilter';
import MoviesSortedByVotes from './components/MoviesSortedByVotes';
import MoviesSortedByTitles from './components/MoviesSortedByTitles';
import './Styles/Burger.scss';
import { useTranslation } from 'react-i18next';

/**
 * This component display all elements within the burger menu which includes the filters, sorted movies votes and titles
 * @returns React Burger menu Component
 * @author Mate Barabas, Celine Tran
 */
function Burger(props) {
    const { t } = useTranslation();
    return (
        <Menu noOverlay burgerBarClassName={`bm-burger-bars ${props.color}`} menuClassName={`bm-menu ${props.color}`}>
            <h4 className='title'>{t('description.sortBy')}</h4>
            <div className='sort-votes'>
                <MoviesSortedByVotes />
            </div>
            <section className='sort-titles'>
                <MoviesSortedByTitles />
            </section>
            <div className='filter'>
                <h4 className='title'>{t('description.genre')}</h4>
                <MovieFilter />
            </div>
        </Menu>
    );

}
export default Burger;