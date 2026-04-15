import client from "./client";

export async function fetchCart(sessionId) {
  const { data } = await client.get(`/cart/${sessionId}`);
  return data;
}

export async function addCartItem(payload) {
  const { data } = await client.post("/cart", payload);
  return data;
}

export async function updateCartItem(cartItemId, payload) {
  const { data } = await client.put(`/cart/${cartItemId}`, payload);
  return data;
}

export async function removeCartItem(cartItemId, payload) {
  const { data } = await client.delete(`/cart/${cartItemId}`, { data: payload });
  return data;
}
