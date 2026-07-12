import { useEffect, useState } from 'react';
import { autoTagProduct, createProduct, listCategories, listProducts } from '../api/products';

const emptyForm = { title: '', description: '', price: '', imageUrl: '', categoryId: '', stockQuantity: 10 };

export default function AdminPage() {
  const [basicDescription, setBasicDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [tagging, setTagging] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    listCategories().then(setCategories);
    refreshProducts();
  }, []);

  function refreshProducts() {
    listProducts().then((page) => setProducts(page.content));
  }

  async function handleAutoTag() {
    setTagging(true);
    setMessage(null);
    try {
      const suggestion = await autoTagProduct({ imageUrl, basicDescription });
      setForm((f) => ({
        ...f,
        title: suggestion.seoTitle,
        description: suggestion.description,
        imageUrl,
        categoryId: suggestion.categoryId || '',
      }));
      if (!suggestion.categoryId) {
        setMessage(`AI suggested category "${suggestion.categoryName}" — no exact match, pick one manually.`);
      }
    } catch (err) {
      setMessage('AI tagging failed. Fill in the fields manually below.');
    } finally {
      setTagging(false);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    await createProduct({
      title: form.title,
      description: form.description,
      price: Number(form.price),
      imageUrl: form.imageUrl,
      categoryId: form.categoryId ? Number(form.categoryId) : null,
      stockQuantity: Number(form.stockQuantity),
    });
    setForm(emptyForm);
    setBasicDescription('');
    setImageUrl('');
    setMessage('Product created.');
    refreshProducts();
  }

  return (
    <div className="admin-page">
      <h2>Admin — Add Product</h2>

      <div className="ai-tag-box">
        <h3>1. AI Auto-Tag</h3>
        <label>
          Image URL (optional)
          <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://…" />
        </label>
        <label>
          Basic description
          <textarea
            value={basicDescription}
            onChange={(e) => setBasicDescription(e.target.value)}
            placeholder="e.g. wireless earbuds, noise cancelling, 20hr battery"
          />
        </label>
        <button onClick={handleAutoTag} disabled={tagging || !basicDescription.trim()}>
          {tagging ? 'Generating…' : 'Generate title, description & category'}
        </button>
      </div>

      {message && <p className="muted">{message}</p>}

      <form className="product-form" onSubmit={handleCreate}>
        <h3>2. Review & Create</h3>
        <label>
          Title
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        </label>
        <label>
          Description
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
        <label>
          Price
          <input
            type="number"
            step="0.01"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
        </label>
        <label>
          Stock quantity
          <input
            type="number"
            value={form.stockQuantity}
            onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
            required
          />
        </label>
        <label>
          Category
          <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
            <option value="">Uncategorized</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit">Create product</button>
      </form>

      <h3>Existing Products ({products.length})</h3>
      <ul className="admin-product-list">
        {products.map((p) => (
          <li key={p.id}>
            {p.title} — ${Number(p.price).toFixed(2)} ({p.categoryName || 'uncategorized'})
          </li>
        ))}
      </ul>
    </div>
  );
}
