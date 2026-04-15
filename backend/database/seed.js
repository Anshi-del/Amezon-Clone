require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const supabase = require("../config/db");

const categories = [
  { name: "Electronics", slug: "electronics" },
  { name: "Home & Kitchen", slug: "home-kitchen" },
  { name: "Fashion", slug: "fashion" },
  { name: "Books", slug: "books" },
];

const products = [
  {
    title: "EchoSphere Smart Speaker",
    description: "Room-filling audio with voice control, smart home support, and a fabric finish.",
    price: 4999,
    image_url: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=800&q=80",
    image_gallery: [
      "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512446816042-444d64126727?auto=format&fit=crop&w=800&q=80"
    ],
    category_slug: "electronics",
    stock_quantity: 18,
    rating: 4.4,
  },
  {
    title: "Nimbus Wireless Headphones",
    description: "Active noise cancellation, 30-hour battery life, and soft over-ear cushions.",
    price: 7999,
    image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    image_gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80"
    ],
    category_slug: "electronics",
    stock_quantity: 25,
    rating: 4.6,
  },
  {
    title: "ChefCraft Non-Stick Pan Set",
    description: "Three-piece induction-friendly cookware set for quick weekday meals.",
    price: 3499,
    image_url: "https://images.unsplash.com/photo-1584990347449-a18a3039284b?auto=format&fit=crop&w=800&q=80",
    image_gallery: [
      "https://images.unsplash.com/photo-1584990347449-a18a3039284b?auto=format&fit=crop&w=800&q=80"
    ],
    category_slug: "home-kitchen",
    stock_quantity: 30,
    rating: 4.2,
  },
  {
    title: "Cotton Everyday Hoodie",
    description: "Relaxed-fit fleece hoodie designed for light layering and all-day comfort.",
    price: 1899,
    image_url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    image_gallery: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
    ],
    category_slug: "fashion",
    stock_quantity: 40,
    rating: 4.1,
  },
  {
    title: "Deep Work Journal",
    description: "A productivity journal with guided prompts, weekly planning, and premium paper.",
    price: 699,
    image_url: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
    image_gallery: [
      "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80"
    ],
    category_slug: "books",
    stock_quantity: 80,
    rating: 4.8,
  },
  {
    title: "4K UltraWide Monitor",
    description: "34-inch display with HDR support, USB-C connectivity, and immersive visuals.",
    price: 28999,
    image_url: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=800&q=80",
    image_gallery: [
      "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=800&q=80"
    ],
    category_slug: "electronics",
    stock_quantity: 12,
    rating: 4.7,
  }
];

async function seed() {
  try {
    // Clear existing data
    await supabase.from('order_items').delete().neq('id', 0);
    await supabase.from('orders').delete().neq('id', 0);
    await supabase.from('cart_items').delete().neq('id', 0);
    await supabase.from('cart').delete().neq('id', 0);
    await supabase.from('products').delete().neq('id', 0);
    await supabase.from('categories').delete().neq('id', 0);

    // Insert categories
    const { data: categoryData, error: categoryError } = await supabase
      .from('categories')
      .insert(categories)
      .select('id, slug');

    if (categoryError) throw categoryError;

    const categoryMap = Object.fromEntries(
      categoryData.map((row) => [row.slug, row.id])
    );

    // Insert products
    const productsToInsert = products.map((product) => ({
      title: product.title,
      description: product.description,
      price: product.price,
      image_url: product.image_url,
      image_gallery: product.image_gallery,
      category_id: categoryMap[product.category_slug],
      stock_quantity: product.stock_quantity,
      rating: product.rating,
    }));

    const { error: productError } = await supabase
      .from('products')
      .insert(productsToInsert);

    if (productError) throw productError;

    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  }
}

seed();

    for (const category of categories) {
      await connection.query(
        "INSERT INTO categories (name, slug) VALUES (?, ?)",
        [category.name, category.slug]
      );
    }

    const [categoryRows] = await connection.query(
      "SELECT id, slug FROM categories"
    );
    const categoryMap = Object.fromEntries(
      categoryRows.map((row) => [row.slug, row.id])
    );

    for (const product of products) {
      await connection.query(
        `
          INSERT INTO products
            (title, description, price, image_url, image_gallery, category_id, stock_quantity, rating)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          product.title,
          product.description,
          product.price,
          product.image_url,
          product.image_gallery,
          categoryMap[product.category_slug],
          product.stock_quantity,
          product.rating,
        ]
      );
    }

    await connection.commit();
    console.log("Database seeded successfully");
  } catch (error) {
    await connection.rollback();
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    connection.release();
    await pool.end();
  }
}

seed();
