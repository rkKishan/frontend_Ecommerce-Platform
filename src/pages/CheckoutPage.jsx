import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkout } from '../api/cart';
import { useCart } from '../context/CartContext.jsx';

export default function CheckoutPage() {
  const { cart, refresh } = useCart();
  const navigate = useNavigate();
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [order, setOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await checkout({ shippingName, shippingAddress });
      setOrder(result);
      await refresh();
    } finally {
      setSubmitting(false);
    }
  }

  if (order) {
    return (
      <div className="order-confirmation">
        <h2>Order placed!</h2>
        <p>Order #{order.id} — total ${Number(order.totalAmount).toFixed(2)}</p>
        <button onClick={() => navigate('/')}>Back to shop</button>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return <p>Your cart is empty — nothing to check out.</p>;
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <p>This is a mock checkout — no real payment is processed.</p>
      <label>
        Full name
        <input value={shippingName} onChange={(e) => setShippingName(e.target.value)} required />
      </label>
      <label>
        Shipping address
        <input value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} required />
      </label>
      <p className="subtotal">Total: ${Number(cart.subtotal).toFixed(2)}</p>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Placing order…' : 'Place order'}
      </button>
    </form>
  );
}
