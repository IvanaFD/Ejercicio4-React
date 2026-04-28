import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <div className="notfound">
      <h1 className="notfound-code">404</h1>
      <p className="notfound-msg">Página no encontrada</p>
      <Link to="/" className="notfound-link">Volver al inicio</Link>
    </div>
  )
}

export default NotFound
