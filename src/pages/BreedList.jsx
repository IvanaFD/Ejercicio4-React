import { useEffect, useState } from 'react'
import { getBreeds } from '../data/api'
import BreedCard from '../components/BreedCard'
import './BreedList.css'

function BreedList() {
  const [breeds, setBreeds] = useState([])
  
  useEffect(() => {
    getBreeds().then(setBreeds)
  }, [])

  

  return (
    <div className="breed-list-page">
      <h1>Cat Breeds</h1>

      <div className="breed-list-grid">
        {breeds.map((breed) => (
          <BreedCard key={breed.id} breed={breed} />
        ))}
      </div>
    </div>
  )
}

export default BreedList
