import client from "./client";

export async function placeOrder(payload) {
  const { data } = await client.post("/orders", payload);
  return data;
}

export async function fetchOrder(orderNumber) {
  const { data } = await client.get(`/orders/${orderNumber}`);
  return data;
}
