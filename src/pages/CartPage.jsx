import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function CartPage() {
  const { cart, updateItem, removeItem } = useCart();

  if (cart.items.length === 0) {
    return (
      <div>
        <p>Your cart is empty.</p>
        <Link to="/">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.items.map((item) => (
            <tr key={item.productId}>
              <td>{item.title}</td>
              <td>${Number(item.unitPrice).toFixed(2)}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.productId, Number(e.target.value))}
                />
              </td>
              <td>${Number(item.lineTotal).toFixed(2)}</td>
              <td>
                <button onClick={() => removeItem(item.productId)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="subtotal">Subtotal: ${Number(cart.subtotal).toFixed(2)}</p>
      <Link to="/checkout">
        <button>Checkout</button>
      </Link>
    </div>
  );
}
