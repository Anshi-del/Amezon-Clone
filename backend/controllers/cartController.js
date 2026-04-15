const Cart = require("../models/Cart");
const CartItem = require("../models/CartItem");
const Product = require("../models/Product");

async function buildCartResponse(sessionId) {
  const cart = await Cart.findBySessionId(sessionId);

  if (!cart) {
    return {
      cartId: null,
      sessionId,
      items: [],
      totals: {
        itemCount: 0,
        subtotal: 0,
      },
    };
  }

  const items = await CartItem.findDetailedByCartId(cart.id);
  const subtotal = items.reduce((sum, item) => sum + Number(item.subtotal), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cartId: cart.id,
    sessionId,
    items,
    totals: {
      itemCount,
      subtotal,
    },
  };
}

async function getCart(req, res, next) {
  try {
    const cart = await buildCartResponse(req.params.sessionId);
    res.json(cart);
  } catch (error) {
    next(error);
  }
}

async function addToCart(req, res, next) {
  try {
    const { sessionId, productId, quantity } = req.body;
    const product = await Product.findById(productId);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    if (product.stock_quantity < quantity) {
      const error = new Error("Requested quantity is not available in stock");
      error.statusCode = 400;
      throw error;
    }

    const cart = await Cart.findOrCreate(sessionId);
    const existingItem = await CartItem.findByCartAndProduct(cart.id, productId);

    if (existingItem) {
      const updatedQuantity = existingItem.quantity + quantity;

      if (updatedQuantity > product.stock_quantity) {
        const error = new Error("Requested quantity exceeds available stock");
        error.statusCode = 400;
        throw error;
      }

      await CartItem.updateQuantity(existingItem.id, updatedQuantity);
    } else {
      await CartItem.create(cart.id, productId, quantity);
    }

    const updatedCart = await buildCartResponse(sessionId);
    res.status(201).json(updatedCart);
  } catch (error) {
    next(error);
  }
}

async function updateCartItem(req, res, next) {
  try {
    const cartItemId = Number(req.params.cartItemId);
    const { quantity, sessionId } = req.body;
    const cartItem = await CartItem.findById(cartItemId);

    if (!cartItem) {
      const error = new Error("Cart item not found");
      error.statusCode = 404;
      throw error;
    }

    const product = await Product.findById(cartItem.product_id);
    if (quantity > product.stock_quantity) {
      const error = new Error("Requested quantity exceeds available stock");
      error.statusCode = 400;
      throw error;
    }

    await CartItem.updateQuantity(cartItemId, quantity);
    const cart = await buildCartResponse(sessionId);

    res.json(cart);
  } catch (error) {
    next(error);
  }
}

async function removeCartItem(req, res, next) {
  try {
    const cartItemId = Number(req.params.cartItemId);
    const { sessionId } = req.body;
    const cartItem = await CartItem.findById(cartItemId);

    if (!cartItem) {
      const error = new Error("Cart item not found");
      error.statusCode = 404;
      throw error;
    }

    await CartItem.deleteById(cartItemId);

    const cart = await buildCartResponse(sessionId);
    res.json(cart);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
};
