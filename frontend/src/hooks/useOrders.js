import { useEffect, useState } from "react";
import { fetchOrder } from "../api/orders";

export function useOrders(orderNumber) {
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrder() {
      try {
        setLoading(true);
        const data = await fetchOrder(orderNumber);
        setOrderData(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load order");
      } finally {
        setLoading(false);
      }
    }

    if (orderNumber) {
      loadOrder();
    }
  }, [orderNumber]);

  return { orderData, loading, error };
}
