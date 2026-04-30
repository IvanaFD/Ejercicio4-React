import { Link } from 'react-router-dom'
import { House, Cat } from 'lucide-react'
import '../styles/NavLinks.css'


function NavLinks() {
    return (
    <>
        <Link to="/" className="navbar-link">
            <House size={18} />
            Inicio
        </Link>
        <Link to="/breeds" className="navbar-link">
            <Cat size={18} />
            Gatos
        </Link>
        </>
    )
    }

export default NavLinks
