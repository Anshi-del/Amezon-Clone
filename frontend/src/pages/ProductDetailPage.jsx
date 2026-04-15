import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchProductById } from "../api/products";
import ProductCarousel from "../components/ProductCarousel/ProductCarousel";
import { formatPrice } from "../utils/formatPrice";

function ProductDetailPage({ onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        setError("");
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load product");
      }
    }

    loadProduct();
  }, [id]);

  async function handleBuyNow() {
    await onAddToCart(product.id, quantity);
    navigate("/checkout");
  }

  if (error) {
    return <div className="empty-state">{error}</div>;
  }

  if (!product) {
    return <div className="empty-state">Loading product...</div>;
  }

  return (
    <section className="detail-page">
      <div className="detail-page__media">
        <ProductCarousel images={product.images} />
      </div>
      <div className="detail-page__content">
        <p className="detail-page__category">{product.category_name}</p>
        <h1>{product.title}</h1>
        <p className="detail-page__rating">Rating: {product.rating} / 5</p>
        <p className="detail-page__price">{formatPrice(product.price)}</p>
        <p className="detail-page__stock">
          {product.stock_quantity > 0 ? "In Stock" : "Currently unavailable"}
        </p>
        <p className="detail-page__description">{product.description}</p>

        <label className="detail-page__qty">
          Quantity
          <input
            className="quantity-input"
            max={product.stock_quantity}
            min="1"
            type="number"
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
          />
        </label>

        <div className="detail-page__actions">
          <button
            className="button button--accent"
            onClick={() => onAddToCart(product.id, quantity)}
            type="button"
          >
            Add to Cart
          </button>
          <button className="button button--secondary" onClick={handleBuyNow} type="button">
            Buy Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
