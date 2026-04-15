const supabase = require("../config/db");

class Product {
  static async findAll({ search, category }) {
    let query = supabase
      .from('products')
      .select(`
        id,
        title,
        description,
        price,
        image_url,
        rating,
        stock_quantity,
        categories (
          name,
          slug
        )
      `)
      .order('id', { ascending: false });

    if (search) {
      query = query.ilike('title', `%${search}%`);
    }

    if (category) {
      query = query.eq('categories.slug', category);
    }

    const { data, error } = await query;
    if (error) throw error;

    // Transform the data to match the expected format
    return data.map(product => ({
      ...product,
      category_name: product.categories?.name,
      category_slug: product.categories?.slug
    }));
  }

  static async findById(id) {
    const { data, error } = await supabase
      .from('products')
      .select(`
        id,
        title,
        description,
        price,
        image_url,
        image_gallery,
        rating,
        stock_quantity,
        categories (
          id,
          name,
          slug
        )
      `)
      .eq('id', id)
      .single();

    if (error) throw error;

    return data ? {
      ...data,
      category_id: data.categories?.id,
      category_name: data.categories?.name,
      category_slug: data.categories?.slug
    } : null;
  }

  static async findByIds(ids) {
    if (!ids.length) {
      return [];
    }

    const { data, error } = await supabase
      .from('products')
      .select('id, title, price, stock_quantity')
      .in('id', ids);

    if (error) throw error;
    return data;
  }
}

module.exports = Product;
