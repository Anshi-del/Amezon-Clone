const supabase = require("../config/db");

class CartItem {
  static async findDetailedByCartId(cartId) {
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        id,
        quantity,
        products (
          id,
          title,
          price,
          image_url,
          stock_quantity
        )
      `)
      .eq('cart_id', cartId)
      .order('id', { ascending: false });

    if (error) throw error;

    return data.map(item => ({
      id: item.id,
      quantity: item.quantity,
      product_id: item.products.id,
      title: item.products.title,
      price: item.products.price,
      image_url: item.products.image_url,
      stock_quantity: item.products.stock_quantity,
      subtotal: item.quantity * item.products.price
    }));
  }

  static async findByCartAndProduct(cartId, productId) {
    const { data, error } = await supabase
      .from('cart_items')
      .select('id, cart_id, product_id, quantity')
      .eq('cart_id', cartId)
      .eq('product_id', productId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;

    return data || null;
  }

  static async create(cartId, productId, quantity) {
    const { data, error } = await supabase
      .from('cart_items')
      .insert({ cart_id: cartId, product_id: productId, quantity })
      .select('id, cart_id, product_id, quantity')
      .single();

    if (error) throw error;

    return data;
  }

  static async updateQuantity(cartItemId, quantity) {
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', cartItemId);

    if (error) throw error;
  }

  static async deleteById(cartItemId) {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', cartItemId);

    if (error) throw error;
  }

  static async deleteByCartId(cartId) {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('cart_id', cartId);

    if (error) throw error;
  }

  static async findById(cartItemId) {
    const { data, error } = await supabase
      .from('cart_items')
      .select('id, cart_id, product_id, quantity')
      .eq('id', cartItemId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;

    return data || null;
  }
}

module.exports = CartItem;
