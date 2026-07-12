import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { listCategories, listProducts, searchProducts } from '../api/products';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchActive, setSearchActive] = useState(false);

  useEffect(() => {
    listCategories().then(setCategories);
  }, []);

  useEffect(() => {
    if (searchActive) return;
    setLoading(true);
    listProducts(categoryId || undefined)
      .then((page) => setProducts(page.content))
      .finally(() => setLoading(false));
  }, [categoryId, searchActive]);

  async function handleSearch(query) {
    setLoading(true);
    setSearchActive(true);
    try {
      const results = await searchProducts(query);
      setProducts(results);
    } finally {
      setLoading(false);
    }
  }

  function handleClearSearch() {
    setSearchActive(false);
  }

  return (
    <div>
      <SearchBar onSearch={handleSearch} onClear={handleClearSearch} />

      {!searchActive && (
        <div className="category-filter">
          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {loading && <p>Loading…</p>}
      {!loading && products.length === 0 && <p>No products found.</p>}

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
