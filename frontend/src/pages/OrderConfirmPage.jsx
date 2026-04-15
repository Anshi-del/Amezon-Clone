import { useParams } from "react-router-dom";
import { useOrders } from "../hooks/useOrders";
import { formatPrice } from "../utils/formatPrice";

function OrderConfirmPage() {
  const { orderNumber } = useParams();
  const { orderData, loading, error } = useOrders(orderNumber);

  if (loading) {
    return <div className="empty-state">Loading order...</div>;
  }

  if (error) {
    return <div className="empty-state">{error}</div>;
  }

  return (
    <section className="confirmation-card">
      <p className="confirmation-card__status">Order placed successfully</p>
      <h1>{orderData.order.order_number}</h1>
      <p>Shipping to: {orderData.order.shipping_address}</p>
      <p>Total paid: {formatPrice(orderData.order.total_amount)}</p>

      <div className="confirmation-card__items">
        {orderData.items.map((item) => (
          <div className="confirmation-card__item" key={item.id}>
            <span>{item.product_title}</span>
            <span>
              {item.quantity} x {formatPrice(item.price_at_purchase)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OrderConfirmPage;
