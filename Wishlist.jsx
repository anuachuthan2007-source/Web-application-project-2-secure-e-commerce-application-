import { useCart } from "../context/CartContext.jsx";
import ProductList from "../components/ProductList.jsx";

function Wishlist() {
  const { wishlist } = useCart();
  return (
    <section>
      <h1>My Wishlist</h1>
      <ProductList products={wishlist} emptyMessage="Your wishlist is empty. Tap the heart on a product to save it." />
    </section>
  );
}

export default Wishlist;
