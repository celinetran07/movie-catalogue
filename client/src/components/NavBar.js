import SearchBar from "./SearchBar";
import '../NavBar.css';
import { Link } from "react-router-dom";

/**
 * This is the navigation bar for the website. 
 * @returns React App Component listing link to all user accessible pages.
 * @author Celine Tran
 */
function NavBar() {
	return (
		<nav>
			<SearchBar/>
			<div>
				<ul id="navbar">
					<li><Link to="/">Home</Link></li>
					<li><Link to="/watchlist">Watchlist</Link></li>
				</ul>
			</div>
			</nav>
	)
}

export default NavBar;