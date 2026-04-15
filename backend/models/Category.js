const supabase = require("../config/db");

class Category {
  static async findAll() {
    const { data, error } = await supabase
      .from('categories')
      .select('id, name, slug')
      .order('name', { ascending: true });

    if (error) throw error;
    return data;
  }
}

module.exports = Category;
