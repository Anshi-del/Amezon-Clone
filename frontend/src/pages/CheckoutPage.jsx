import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../api/orders";
import CheckoutForm from "../components/CheckoutForm/CheckoutForm";
import CartSummary from "../components/CartSummary/CartSummary";
import { getSessionId } from "../utils/session";

function CheckoutPage({ cart, refreshCart }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(shippingAddress) {
    try {
      setLoading(true);
      setError("");

      const order = await placeOrder({
        sessionId: getSessionId(),
        shippingAddress,
      });

      await refreshCart();
      navigate(`/order-confirmation/${order.orderNumber}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="two-column-layout">
      <div className="stack-list">
        {error ? <div className="empty-state">{error}</div> : null}
        <CheckoutForm loading={loading} onSubmit={handleSubmit} />
      </div>
      <CartSummary showCheckout={false} totals={cart.totals} />
    </section>
  );
}

export default CheckoutPage;
