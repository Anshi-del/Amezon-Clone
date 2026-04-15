import { useEffect, useState } from "react";

function SearchBar({ onSearch, defaultValue = "" }) {
  const [query, setQuery] = useState(defaultValue);

  useEffect(() => {
    setQuery(defaultValue);
  }, [defaultValue]);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query.trim());
  }

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <input
        aria-label="Search products"
        className="searchbar__input"
        placeholder="Search Amazon clone"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button className="searchbar__button" type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
