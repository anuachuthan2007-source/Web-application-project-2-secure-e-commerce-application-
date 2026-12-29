import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Navbar({ theme, toggleTheme }) {
  const { cartCount, wishlist } = useCart();
  const navigate = useNavigate();

  // Go to the home page, then scroll down to the product section
  const goToProducts = () => {
    navigate("/");
    setTimeout(() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">Shop<span>Ease</span></Link>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <button className="link-btn" onClick={goToProducts}>Products</button>
          <NavLink to="/wishlist">Wishlist ({wishlist.length})</NavLink>
          <NavLink to="/cart">Cart <span className="badge">{cartCount}</span></NavLink>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
