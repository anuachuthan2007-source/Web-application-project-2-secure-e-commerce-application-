function SortDropdown({ value, onChange }) {
  return (
    <select className="control" aria-label="Sort products" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="default">Default Sorting</option>
      <option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option>
    </select>
  );
}

export default SortDropdown;
