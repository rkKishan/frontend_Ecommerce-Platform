import { useState } from 'react';
import { getReviewSummary } from '../api/reviews';

export default function ReviewSummary({ productId }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      const data = await getReviewSummary(productId);
      setSummary(data);
    } catch (err) {
      setError('Could not generate summary right now.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="review-summary">
      {!summary && (
        <button onClick={handleGenerate} disabled={loading}>
          {loading ? 'Summarizing reviews…' : 'AI Summary'}
        </button>
      )}
      {error && <p className="error">{error}</p>}
      {summary && !summary.available && (
        <p className="muted">Not enough reviews yet for an AI summary.</p>
      )}
      {summary && summary.available && (
        <div className="summary-box">
          <h4>AI Summary {summary.fromCache && <span className="muted">(cached)</span>}</h4>
          <ul>
            {summary.highlights.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
