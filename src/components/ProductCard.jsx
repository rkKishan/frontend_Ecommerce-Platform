import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.imageUrl || 'https://placehold.co/300x200?text=Product'} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>
      <p className="price">${Number(product.price).toFixed(2)}</p>
      <button onClick={() => addItem(product.id, 1)}>Add to cart</button>
    </div>
  );
}
