import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProduct } from '../api/products';
import { createReview, listReviews } from '../api/reviews';
import { useCart } from '../context/CartContext.jsx';
import ReviewSummary from '../components/ReviewSummary.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState('');

  useEffect(() => {
    getProduct(id).then(setProduct);
    listReviews(id).then(setReviews);
  }, [id]);

  async function handleSubmitReview(e) {
    e.preventDefault();
    if (!body.trim()) return;
    const review = await createReview(id, { rating: Number(rating), body });
    setReviews((prev) => [review, ...prev]);
    setBody('');
  }

  if (!product) return <p>Loading…</p>;

  return (
    <div className="product-detail">
      <img src={product.imageUrl || 'https://placehold.co/500x350?text=Product'} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p className="price">${Number(product.price).toFixed(2)}</p>
        <p>{product.description}</p>
        <button onClick={() => addItem(product.id, 1)}>Add to cart</button>

        <ReviewSummary productId={id} />

        <section className="reviews">
          <h3>Reviews ({reviews.length})</h3>
          <form onSubmit={handleSubmitReview} className="review-form">
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} star{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Share your thoughts on this product…"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <button type="submit">Post review</button>
          </form>

          <ul className="review-list">
            {reviews.map((r) => (
              <li key={r.id}>
                <strong>{r.rating}/5</strong> — {r.body}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
