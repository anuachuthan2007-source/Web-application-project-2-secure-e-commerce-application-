import ProductCard from "./ProductCard.jsx";

// Props: products (array to display), emptyMessage (text when the array is empty)
function ProductList({ products, emptyMessage = "No products found. Try another search or category." }) {
  if (products.length === 0) {
    return <p className="message">{emptyMessage}</p>;
  }
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
