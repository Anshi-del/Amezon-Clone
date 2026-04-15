const supabase = require("../config/db");

class OrderItem {
  static async createMany(orderId, items) {
    if (!items.length) {
      return;
    }

    const orderItems = items.map((item) => ({
      order_id: orderId,
      product_id: item.productId,
      product_title: item.productTitle,
      price_at_purchase: item.priceAtPurchase,
      quantity: item.quantity,
    }));

    const { error } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (error) throw error;
  }

  static async findByOrderId(orderId) {
    const { data, error } = await supabase
      .from('order_items')
      .select('id, product_id, product_title, price_at_purchase, quantity')
      .eq('order_id', orderId)
      .order('id', { ascending: true });

    if (error) throw error;

    return data.map(item => ({
      ...item,
      subtotal: item.price_at_purchase * item.quantity
    }));
  }
}

module.exports = OrderItem;
