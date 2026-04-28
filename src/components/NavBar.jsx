import { Link } from 'react-router-dom'
import NavLinks from './NavLinks'
import SearchBar from './SearchBar'
import './NavBar.css'

function NavBar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
            <img src="/icon.png" alt="Cat Explorer" height="60" />
            </Link>


            <div className="navbar-center">
                <NavLinks />
                <SearchBar />
            </div>

            <button className="navbar-theme-btn">Modo oscuro</button>
        </nav>
    ) 
}

export default NavBar
