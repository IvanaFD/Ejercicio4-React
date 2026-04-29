import PropTypes from 'prop-types'

function SearchBar({ value, onChange, placeholder = 'Buscar raza...' }) {
    return (
    <input
        type="text"
        className="navbar-search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
    />
    )
    }

    SearchBar.propTypes = {
    value: PropTypes.string,
    onChange: PropTypes.func,
    placeholder: PropTypes.string,
    }


export default SearchBar
