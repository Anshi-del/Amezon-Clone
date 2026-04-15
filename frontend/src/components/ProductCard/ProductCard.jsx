import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <Link className="product-card__image-link" to={`/products/${product.id}`}>
        <img alt={product.title} className="product-card__image" src={product.image_url} />
      </Link>

      <div className="product-card__content">
        <Link className="product-card__title" to={`/products/${product.id}`}>
          {product.title}
        </Link>
        <p className="product-card__rating">Rating: {product.rating} / 5</p>
        <p className="product-card__price">{formatPrice(product.price)}</p>
        <button
          className="button button--accent"
          onClick={() => onAddToCart(product.id, 1)}
          type="button"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
