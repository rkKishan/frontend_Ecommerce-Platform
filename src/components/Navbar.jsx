import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        AI Storefront
      </Link>
      <nav>
        <Link to="/cart">Cart ({itemCount})</Link>
        <Link to="/admin">Admin</Link>
      </nav>
    </header>
  );
}
