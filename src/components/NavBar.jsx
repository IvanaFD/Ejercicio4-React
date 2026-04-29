import { Link} from 'react-router-dom'
import NavLinks from './NavLinks'
import './NavBar.css'
import BreedSearch from './BreedSearch'

function NavBar() {

    

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
            <img src="/logo.png" alt="Cat Explorer" height="80" />
            </Link>


            <div className="navbar-center">
                <NavLinks />
                <BreedSearch />
            </div>

            <button className="navbar-theme-btn">Modo oscuro</button>
        </nav>
    ) 
}

export default NavBar
