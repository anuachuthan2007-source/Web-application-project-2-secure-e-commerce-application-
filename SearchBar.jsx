function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="control"
      placeholder="Search products by title..."
      aria-label="Search products"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default SearchBar;
