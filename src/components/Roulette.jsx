import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBreeds } from '../data/api'
import {  Cat } from 'lucide-react'
import '../styles/Roulette.css'

function Roulette() {
  const [breeds, setBreeds] = useState([])
  const [spinning, setSpinning] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    getBreeds().then(setBreeds)
  }, [])

  function handleSpin() {
    if (spinning || breeds.length === 0) return
    setSpinning(true)
    setTimeout(() => {
      const random = breeds[Math.floor(Math.random() * breeds.length)]
      navigate(`/breeds/${random.id}`)
    }, 2200)
  }

  return (
    <div className="roulette-section">
      <h2 className="roulette-title">¿No sabés qué raza elegir?</h2>
      <p className="roulette-subtitle">Girá la ruleta y descubrí una al azar</p>
      <div className="roulette-container">
        <div className="roulette-pointer">▼</div>
        <div
          className={`roulette-wheel ${spinning ? 'spinning' : ''}`}
          onClick={handleSpin}
        >
          <div className="roulette-center">
            {spinning ? <Cat /> : '¡Girar!'}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Roulette