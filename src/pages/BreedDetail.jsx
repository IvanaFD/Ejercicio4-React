import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getBreedById, getBreedImageUrl } from '../data/api'
import '../styles/BreedDetail.css'

function BreedDetail() {
  const { id } = useParams()
  const [breed, setBreed] = useState(null)

  useEffect(() => {
    getBreedById(id).then(setBreed)
  }, [id])

  if (!breed) return <div className="breed-detail-loading">Loading...</div>

  const imageUrl = breed.reference_image_id
    ? getBreedImageUrl(breed.reference_image_id)
    : 'https://placehold.co/600x400?text=No+Image'

  return (
    <div className="breed-detail-page">
      <Link to="/breeds" className="breed-detail-back">← Back to breeds</Link>
      <div className="breed-detail-content">
        <img src={imageUrl} alt={breed.name} className="breed-detail-img" />
        <div className="breed-detail-info">
          <h1>{breed.name}</h1>
          <span className="breed-detail-origin">{breed.origin}</span>
          <p className="breed-detail-desc">{breed.description}</p>
          <div className="breed-detail-tags">
            {breed.temperament?.split(', ').map((t) => (
              <span key={t} className="breed-tag">{t}</span>
            ))}
          </div>
          <div className="breed-detail-stats">
            <div className="breed-stat">
              <span className="stat-label">Weight</span>
              <span>{breed.weight?.metric} kg</span>
            </div>
            <div className="breed-stat">
              <span className="stat-label">Life span</span>
              <span>{breed.life_span} years</span>
            </div>
            <div className="breed-stat">
              <span className="stat-label">Indoor</span>
              <span>{breed.indoor ? 'Yes' : 'No'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BreedDetail
