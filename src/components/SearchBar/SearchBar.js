import './SearchBar.css';

function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="search-bar"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by product name..."
      aria-label="Search products"
    />
  );
}

export default SearchBar;
