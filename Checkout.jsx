import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);

  // Update one field at a time: [e.target.name] is the field's name attribute
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const found = {};
    if (form.name.trim().length < 2) found.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = "Please enter a valid email.";
    if (!/^\d{10}$/.test(form.phone)) found.phone = "Phone number must be 10 digits.";
    if (form.address.trim().length < 10) found.address = "Please enter your full delivery address.";
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      clearCart(); // demo only: no real payment is taken
      setPlaced(true);
    }
  };

  if (placed) {
    return (
      <div className="message">
        <h2>Thank you, {form.name}! 🎉</h2>
        <p>Your demo order has been placed. No payment was taken.</p>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="message">
        <h2>Your shopping cart is empty!</h2>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  const fields = [
    { name: "name", label: "Full Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "phone", label: "Phone Number", type: "tel" },
  ];

  return (
    <section>
      <h1>Checkout</h1>
      <form className="checkout" onSubmit={handleSubmit} noValidate>
        {fields.map(({ name, label, type }) => (
          <div className="field" key={name}>
            <label htmlFor={name}>{label}</label>
            <input id={name} name={name} type={type} className="control" value={form[name]} onChange={handleChange} />
            {errors[name] && <span className="error">{errors[name]}</span>}
          </div>
        ))}
        <div className="field">
          <label htmlFor="address">Delivery Address</label>
          <textarea id="address" name="address" rows="3" className="control" value={form.address} onChange={handleChange} />
          {errors.address && <span className="error">{errors.address}</span>}
        </div>
        <p className="grand">Order total: <strong>${cartTotal.toFixed(2)}</strong></p>
        <button type="submit" className="btn btn-accent">Place Order</button>
      </form>
    </section>
  );
}

export default Checkout;
