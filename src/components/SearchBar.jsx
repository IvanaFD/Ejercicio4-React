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

export default SearchBar
