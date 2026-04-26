import './Masonry.css'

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

export default Masonry

