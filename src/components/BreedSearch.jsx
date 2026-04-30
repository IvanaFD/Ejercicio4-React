import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBreeds, getBreedImageUrl } from '../data/api'
import '../styles/BreedSearch.css'

function BreedSearch() {
    const [query, setQuery] = useState('')
    const [breeds, setBreeds] = useState([])
    const [showDropdown, setShowDropdown] = useState(false)
    const navigate = useNavigate()
    const ref = useRef(null)

    useEffect(() => {
        getBreeds().then(setBreeds)
    }, [])

    useEffect(() => {
        function handleClickOutside(e) {
        if (ref.current && !ref.current.contains(e.target)) {
            setShowDropdown(false)
        }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const suggestions = query
        ? breeds.filter((b) => b.name.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
        : []

    function handleSelect(breed) {
        setQuery('')
        setShowDropdown(false)
        navigate(`/breeds/${breed.id}`)
    }

    return (
        <div className="breed-search" ref={ref}>
        <input
            type="text"
            className="navbar-search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowDropdown(true) }}
            placeholder="Buscar raza..."
        />
        {showDropdown && suggestions.length > 0 && (
            <div className="breed-search-dropdown">
            {suggestions.map((breed) => (
                <button key={breed.id} className="breed-search-item" onClick={() => handleSelect(breed)}>
                {breed.reference_image_id && (
                    <img src={getBreedImageUrl(breed.reference_image_id)} alt={breed.name} />
                )}
                <span>{breed.name}</span>
                </button>
            ))}
            </div>
        )}
        </div>
    )
}

export default BreedSearch
