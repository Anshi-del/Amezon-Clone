function generateOrderId() {
  const timestamp = Date.now();
  const suffix = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `ORD-${timestamp}-${suffix}`;
}

module.exports = generateOrderId;
