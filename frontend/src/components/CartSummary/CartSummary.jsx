import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";

function CartSummary({ totals, showCheckout = true }) {
  return (
    <aside className="summary-card">
      <h2>Order Summary</h2>
      <p>Items: {totals?.itemCount || 0}</p>
      <p className="summary-card__total">Subtotal: {formatPrice(totals?.subtotal || 0)}</p>
      {showCheckout && (
        <Link className="button button--accent summary-card__action" to="/checkout">
          Proceed to Checkout
        </Link>
      )}
    </aside>
  );
}

export default CartSummary;
