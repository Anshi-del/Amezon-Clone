import { formatPrice } from "../../utils/formatPrice";

function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <article className="cart-item">
      <img alt={item.title} className="cart-item__image" src={item.image_url} />
      <div className="cart-item__body">
        <h3>{item.title}</h3>
        <p>{formatPrice(item.price)}</p>
        <div className="cart-item__controls">
          <label>
            Qty
            <input
              className="quantity-input"
              min="1"
              type="number"
              value={item.quantity}
              onChange={(event) =>
                onQuantityChange(item.id, Number(event.target.value))
              }
            />
          </label>
          <button className="button button--ghost" onClick={() => onRemove(item.id)} type="button">
            Remove
          </button>
        </div>
      </div>
      <p className="cart-item__subtotal">{formatPrice(item.subtotal)}</p>
    </article>
  );
}

export default CartItem;
