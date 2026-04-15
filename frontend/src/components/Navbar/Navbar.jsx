import { Link, useNavigate, useSearchParams } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";

function Navbar({ cartCount }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  function handleSearch(searchTerm) {
    const nextParams = new URLSearchParams(searchParams);

    if (searchTerm) {
      nextParams.set("search", searchTerm);
    } else {
      nextParams.delete("search");
    }

    navigate(`/?${nextParams.toString()}`);
  }

  return (
    <header className="navbar">
      <Link className="navbar__logo" to="/">
        <span className="navbar__logo-main">amazon</span>
        <span className="navbar__logo-sub">clone</span>
      </Link>

      <SearchBar
        defaultValue={searchParams.get("search") || ""}
        onSearch={handleSearch}
      />

      <Link className="navbar__cart" to="/cart">
        <span>Cart</span>
        <span className="navbar__badge">{cartCount}</span>
      </Link>
    </header>
  );
}

export default Navbar;
