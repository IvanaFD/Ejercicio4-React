import PropTypes from 'prop-types'
import '../styles/Masonry.css'

function Masonry({ images }) {
    return (
        <div className="masonry-layout">
        {images.map((img) => (
            <div key={img.id} className="masonry-item">
            <img
                src={img.url}
                alt="cat"
                style={{ width: '100%', display: 'block', borderRadius: '10px' }}
            />
            </div>
        ))}
        </div>
    )
}

Masonry.propTypes = {
    images: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            url: PropTypes.string.isRequired,
        })
    ).isRequired,
}

export default Masonry

