const supabase = require("../config/db");

class Cart {
  static async findBySessionId(sessionId) {
    const { data, error } = await supabase
      .from('cart')
      .select('id, session_id, created_at')
      .eq('session_id', sessionId)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "not found"

    return data || null;
  }

  static async create(sessionId) {
    const { data, error } = await supabase
      .from('cart')
      .insert({ session_id: sessionId })
      .select('id, session_id')
      .single();

    if (error) throw error;

    return data;
  }

  static async findOrCreate(sessionId) {
    const existingCart = await this.findBySessionId(sessionId);
    if (existingCart) {
      return existingCart;
    }

    return this.create(sessionId);
  }

  static async deleteById(cartId) {
    const { error } = await supabase
      .from('cart')
      .delete()
      .eq('id', cartId);

    if (error) throw error;
  }
}

module.exports = Cart;
