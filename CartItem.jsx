import { useCart } from "../context/CartContext.jsx";

// Props: item (one object from the cart array)
function CartItem({ item }) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const { id, title, price, image, quantity } = item;

  return (
    <li className="cart-item">
      <img src={image} alt={title} />
      <div className="cart-info">
        <h3>{title}</h3>
        <p className="price">${price.toFixed(2)}</p>
        <div className="qty">
          <button onClick={() => decreaseQuantity(id)} aria-label="Decrease quantity">−</button>
          <span>{quantity}</span>
          <button onClick={() => increaseQuantity(id)} aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div className="cart-side">
        <p className="item-total">${(price * quantity).toFixed(2)}</p>
        <button className="btn btn-danger" onClick={() => removeFromCart(id)}>Remove</button>
      </div>
    </li>
  );
}

export default CartItem;
