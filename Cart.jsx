import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";

function Cart() {
  const { cart, cartCount, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="message">
        <h2>Your shopping cart is empty!</h2>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
        <aside className="summary">
          <h2>Order Summary</h2>
          <p><span>Total items</span><strong>{cartCount}</strong></p>
          <p><span>Subtotal</span><strong>${cartTotal.toFixed(2)}</strong></p>
          <p className="grand"><span>Grand total</span><strong>${cartTotal.toFixed(2)}</strong></p>
          <Link to="/checkout" className="btn btn-accent">Proceed to Checkout</Link>
          <Link to="/" className="btn btn-outline">Continue Shopping</Link>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
