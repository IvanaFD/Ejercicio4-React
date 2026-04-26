import { Link } from 'react-router-dom'
import { House, Cat } from 'lucide-react'
import './NavLinks.css'


function NavLinks() {
    return (
    <>
        <Link to="/" className="navbar-link">
            <House size={18} />
            Home
        </Link>
        <Link to="/breeds" className="navbar-link">
            <Cat size={18} />
            Cats
        </Link>
        </>
    )
    }

export default NavLinks
