import { useEffect, useState } from "react";
import {
  addCartItem,
  fetchCart,
  removeCartItem,
  updateCartItem,
} from "../api/cart";
import { getSessionId } from "../utils/session";

export function useCart() {
  const [cart, setCart] = useState({
    items: [],
    totals: { itemCount: 0, subtotal: 0 },
  });
  const [sessionId] = useState(() => getSessionId());

  async function refreshCart() {
    const data = await fetchCart(sessionId);
    setCart(data);
    return data;
  }

  useEffect(() => {
    refreshCart();
  }, []);

  async function addToCart(productId, quantity = 1) {
    const data = await addCartItem({ sessionId, productId, quantity });
    setCart(data);
    return data;
  }

  async function updateQuantity(cartItemId, quantity) {
    const data = await updateCartItem(cartItemId, { sessionId, quantity });
    setCart(data);
    return data;
  }

  async function removeFromCart(cartItemId) {
    const data = await removeCartItem(cartItemId, { sessionId });
    setCart(data);
    return data;
  }

  return {
    cart,
    sessionId,
    itemCount: cart.totals?.itemCount || 0,
    refreshCart,
    addToCart,
    updateQuantity,
    removeFromCart,
  };
}
