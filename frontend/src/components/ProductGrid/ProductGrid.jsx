import ProductCard from "../ProductCard/ProductCard";

function ProductGrid({ products, loading, onAddToCart }) {
  if (loading) {
    return <div className="empty-state">Loading products...</div>;
  }

  if (!products.length) {
    return <div className="empty-state">No products matched your search.</div>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductGrid;
