import { createContext, useContext, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const CartContext = createContext();

// Shortcut so components can write: const { cart } = useCart();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("cart", [], Array.isArray);
  const [wishlist, setWishlist] = useLocalStorage("wishlist", [], Array.isArray);
  const [toast, setToast] = useState("");

  // Show a small message for 2 seconds
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2000);
  };

  // Add: if the product is already in the cart, increase quantity instead of duplicating
  const addToCart = (product) => {
    const { id, title, price, image } = product;
    setCart((prev) =>
      prev.some((item) => item.id === id)
        ? prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...prev, { id, title, price, image, quantity: 1 }]
    );
    showToast("Added to cart");
  };

  const increaseQuantity = (id) =>
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));

  // Decrease by one; filter removes any item whose quantity reaches 0
  const decreaseQuantity = (id) =>
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    const saved = wishlist.some((item) => item.id === product.id);
    setWishlist(saved ? wishlist.filter((item) => item.id !== product.id) : [...wishlist, product]);
    showToast(saved ? "Removed from wishlist" : "Saved to wishlist");
  };

  // Badge number = total quantity of all items (not just unique products)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const value = {
    cart, cartCount, cartTotal, wishlist, toast,
    addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, toggleWishlist,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
