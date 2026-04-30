import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getBreeds } from '../data/api'
import BreedCard from '../components/BreedCard'
import '../styles/BreedList.css'

function BreedList() {
  const [breeds, setBreeds] = useState([])
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  
  useEffect(() => {
    getBreeds().then(setBreeds)
  }, [])

  const filtered = breeds.filter((b) =>
    b.name.toLowerCase().includes(q.toLowerCase())
  )

  

  return (
    <div className="breed-list-page">
      <h1>Cat Breeds</h1>

      <div className="breed-list-grid">
        {filtered.map((breed) => (
          <BreedCard key={breed.id} breed={breed} />
        ))}
      </div>
    </div>
  )
}

export default BreedList
