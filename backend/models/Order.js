const supabase = require("../config/db");

class Order {
  static async create(orderData) {
    const { orderNumber, totalAmount, shippingAddress, status = "PLACED" } = orderData;
    const { data, error } = await supabase
      .from('orders')
      .insert({
        order_number: orderNumber,
        total_amount: totalAmount,
        shipping_address: shippingAddress,
        status
      })
      .select('id, order_number, total_amount, shipping_address, status')
      .single();

    if (error) throw error;

    return data;
  }

  static async findByOrderNumber(orderNumber) {
    const { data, error } = await supabase
      .from('orders')
      .select('id, order_number, total_amount, shipping_address, status, created_at')
      .eq('order_number', orderNumber)
      .single();

    if (error && error.code !== 'PGRST116') throw error;

    return data || null;
  }
}

module.exports = Order;
