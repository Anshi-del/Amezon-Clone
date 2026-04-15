const Category = require("../models/Category");
const Product = require("../models/Product");

async function getProducts(req, res, next) {
  try {
    const products = await Product.findAll({
      search: req.query.search || "",
      category: req.query.category || "",
    });

    res.json(products);
  } catch (error) {
    next(error);
  }
}

function parseImageGallery(value, fallbackUrl) {
  if (!value) {
    return [fallbackUrl];
  }

  if (Array.isArray(value)) {
    return value.length ? value : [fallbackUrl];
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.length ? parsed : [fallbackUrl];
      }
    } catch (err) {
      return [value];
    }

    return [value];
  }

  return [fallbackUrl];
}

async function getProductById(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    res.json({
      ...product,
      images: parseImageGallery(product.image_gallery, product.image_url),
    });
  } catch (error) {
    next(error);
  }
}

async function getCategories(_req, res, next) {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProducts,
  getProductById,
  getCategories,
};
