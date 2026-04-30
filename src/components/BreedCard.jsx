import { Link } from 'react-router-dom'
import { getBreedImageUrl } from '../data/api'
import PropTypes from 'prop-types'
import '../styles/BreedCard.css'

function BreedCard({ breed }) {
  const imageUrl = breed.reference_image_id
    ? getBreedImageUrl(breed.reference_image_id)
    : 'https://placehold.co/300x200?text=No+Image'

  return (
    <Link to={`/breeds/${breed.id}`} className="breed-card">
      <img src={imageUrl} alt={breed.name} className="breed-card-img" />
      <div className="breed-card-body">
        <h3 className="breed-card-name">{breed.name}</h3>
        <span className="breed-card-origin">{breed.origin}</span>
        <p className="breed-card-desc">{breed.description}</p>
      </div>
    </Link>
  )
}

BreedCard.propTypes = {
  breed: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    origin: PropTypes.string,
    description: PropTypes.string,
    reference_image_id: PropTypes.string,
  }).isRequired,
}


export default BreedCard
