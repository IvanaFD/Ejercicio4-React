import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Masonry from '../components/Masonry'
import { getRandomImages } from '../data/api'
import './Home.css'

function Home() {
  const [images, setImages] = useState([])

  useEffect(() => {
    getRandomImages(9).then(setImages)
  }, [])

  return (
    <div className="home">
      <div className="home-hero">
        <h1>Descubre razas de gatos increíbles</h1>
        <p>¡Explora el maravilloso mundo de los gatos! Aprende sobre las diferentes razas, sus personalidades únicas y lo que hace especial a cada una.</p>
        <div className="home-buttons">
          <Link to="/breeds" className="btn-primary">Explore Cats →</Link>
        </div>
      </div>

      <div className="home-masonry">
        <Masonry images={images} />
      </div>
    </div>
  )
}

export default Home
