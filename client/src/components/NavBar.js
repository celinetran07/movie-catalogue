import SearchBar from "./SearchBar";
import '../NavBar.css';
import { Link } from "react-router-dom";
import { useTranslation, Trans } from 'react-i18next';

/**
 * This is the navigation bar for the website. 
 * @returns React App Component listing link to all user accessible pages.
 * @author Celine Tran
 */
function NavBar() {
	const { t, i18n} = useTranslation();

	return (
		<nav>
			<SearchBar/>
			<div>
				<ul id="navbar">
					<li><Link to="/">{t('description.home')} </Link></li>
					<li><Link to="/watchlist">{t('description.watchlist')} </Link></li>
				</ul>
			</div>
			</nav>
	)
}

export default NavBar;