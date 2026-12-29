import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Loading from "../components/Loading.jsx";

function ProductDetails() {
  const { id } = useParams(); // the :id part of /product/:id
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const validId = /^\d+$/.test(id); // only whole numbers are valid IDs

  useEffect(() => {
    if (!validId) { setLoading(false); return; }
    const loadProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Server error");
        const text = await res.text(); // the API sends an empty reply for unknown IDs
        setProduct(text ? JSON.parse(text) : null);
      } catch {
        setError("Could not load this product. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id, validId]);

  const backLink = <Link to="/" className="btn btn-outline">← Back to Products</Link>;

  if (!validId) return <div className="message"><p>Invalid product ID.</p>{backLink}</div>;
  if (loading) return <Loading text="Loading product..." />;
  if (error) return <div className="message error-box"><p>{error}</p>{backLink}</div>;
  if (!product) return <div className="message"><p>Product not found.</p>{backLink}</div>;

  const { title, price, description, category, image, rating } = product;

  return (
    <section>
      {backLink}
      <div className="details">
        <div className="details-img"><img src={image} alt={title} /></div>
        <div className="details-info">
          <p className="category">{category}</p>
          <h1>{title}</h1>
          <p className="rating">⭐ {rating.rate} ({rating.count} reviews)</p>
          <p className="price big">${price.toFixed(2)}</p>
          <p>{description}</p>
          <button className="btn btn-primary" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
