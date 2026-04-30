import { Link} from 'react-router-dom'
import NavLinks from './NavLinks'
import BreedSearch from './BreedSearch'
import ThemeToggle from './ThemeToggle'
import '../styles/NavBar.css'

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

            <ThemeToggle />

        </nav>
    ) 
}

export default NavBar
