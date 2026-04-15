import { useNavigate, useSearchParams } from "react-router-dom";
import CategorySidebar from "../components/CategorySidebar/CategorySidebar";
import ProductGrid from "../components/ProductGrid/ProductGrid";
import { useProducts } from "../hooks/useProducts";

function HomePage({ onAddToCart }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const filters = {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
  };

  const { products, categories, loading, error } = useProducts(filters);

  function handleCategoryChange(categorySlug) {
    const nextParams = new URLSearchParams(searchParams);

    if (categorySlug) {
      nextParams.set("category", categorySlug);
    } else {
      nextParams.delete("category");
    }

    navigate(`/?${nextParams.toString()}`);
  }

  return (
    <section className="home-page">
      <div className="hero-banner">
        <div>
          <p className="hero-banner__eyebrow">Today’s deals</p>
          <h1>Everything you need, with the familiar Amazon-style flow.</h1>
          <p>
            Browse curated products, filter by department, and complete checkout in a
            single smooth session.
          </p>
        </div>
      </div>

      <div className="catalog-layout">
        <CategorySidebar
          categories={categories}
          selected={filters.category}
          onChange={handleCategoryChange}
        />
        <div className="catalog-content">
          {error ? <div className="empty-state">{error}</div> : null}
          <ProductGrid
            loading={loading}
            onAddToCart={onAddToCart}
            products={products}
          />
        </div>
      </div>
    </section>
  );
}

export default HomePage;
