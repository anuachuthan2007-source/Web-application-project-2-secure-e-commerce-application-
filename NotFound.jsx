import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="message">
      <h1>404</h1>
      <p>Oops! This page does not exist.</p>
      <Link to="/" className="btn btn-primary">Go to Home</Link>
    </div>
  );
}

export default NotFound;
