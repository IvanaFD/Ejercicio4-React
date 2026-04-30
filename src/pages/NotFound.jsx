import { Link } from 'react-router-dom'
import '../styles/NotFound.css'

function NotFound() {
  return (
    <div className="notfound">
      <div className="large-404">
        <span className="digit-4">4</span>
        <span className="digit-0">0</span>
        <span className="digit-4-2">4</span>
      </div>
      <h2 className="notfound-msg ">¡Ups! Página no encontrada</h2>
      <img src="/NotFound.png" alt="Cat Explorer" height="200" />
      
      <Link to="/" className="notfound-link">Volver al inicio</Link>
    </div>
  )
}

export default NotFound
