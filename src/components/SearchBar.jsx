import { useState } from 'react';

export default function SearchBar({ onSearch, onClear }) {
  const [query, setQuery] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    } else {
      onClear();
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder='Try "affordable gear for building muscle at home"'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Search</button>
      {query && (
        <button
          type="button"
          className="clear"
          onClick={() => {
            setQuery('');
            onClear();
          }}
        >
          Clear
        </button>
      )}
    </form>
  );
}
