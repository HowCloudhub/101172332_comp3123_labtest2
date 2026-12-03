import { useState } from 'react';

export default function SearchBar({ onSearch, onLocate, busy }) {
  const [query, setQuery] = useState('');

  function submit(event) {
    event.preventDefault();
    const city = query.trim();
    if (city) onSearch(city);
  }

  return (
    <div className="search-tools">
      <form className="search" onSubmit={submit} role="search">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          aria-label="Search city"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for a city..."
          autoComplete="off"
        />
        <button className="search-button" type="submit" disabled={busy || !query.trim()}>
          {busy ? 'Searching…' : 'Search'}
        </button>
      </form>
      <button className="location-button" type="button" onClick={onLocate} disabled={busy} aria-label="Use my location" title="Use my location">
        <span aria-hidden="true">◎</span>
      </button>
    </div>
  );
}
