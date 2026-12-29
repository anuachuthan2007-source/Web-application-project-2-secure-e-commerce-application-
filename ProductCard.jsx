import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

// Props: product (one product object from the API)
function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const { id, title, price, image, rating } = product;
  const saved = wishlist.some((item) => item.id === id);

  return (
    <article className="card">
      <button
        className={`heart ${saved ? "active" : ""}`}
        onClick={() => toggleWishlist(product)}
        aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      >
        ♥
      </button>
      <div className="card-img">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="rating">⭐ {rating.rate} ({rating.count})</p>
      <p className="price">${price.toFixed(2)}</p>
      <div className="card-actions">
        <Link className="btn btn-outline" to={`/product/${id}`}>View Details</Link>
        <button className="btn btn-primary" onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </article>
  );
}

export default ProductCard;
