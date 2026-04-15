const pool = require("../config/db");
const Cart = require("../models/Cart");
const CartItem = require("../models/CartItem");
const Order = require("../models/Order");
const OrderItem = require("../models/OrderItem");
const generateOrderId = require("../utils/generateOrderId");

async function placeOrder(req, res, next) {
  const connection = await pool.getConnection();
  let transactionStarted = false;

  try {
    const { sessionId, shippingAddress } = req.body;
    const cart = await Cart.findBySessionId(sessionId);

    if (!cart) {
      const error = new Error("Cart not found for this session");
      error.statusCode = 404;
      throw error;
    }

    const cartItems = await CartItem.findDetailedByCartId(cart.id);

    if (!cartItems.length) {
      const error = new Error("Cannot place an order with an empty cart");
      error.statusCode = 400;
      throw error;
    }

    const totalAmount = cartItems.reduce(
      (sum, item) => sum + Number(item.subtotal),
      0
    );
    const orderNumber = generateOrderId();

    await connection.beginTransaction();
    transactionStarted = true;

    const order = await Order.create(
      {
        orderNumber,
        totalAmount,
        shippingAddress,
      },
      connection
    );

    await OrderItem.createMany(
      order.id,
      cartItems.map((item) => ({
        productId: item.product_id,
        productTitle: item.title,
        priceAtPurchase: item.price,
        quantity: item.quantity,
      })),
      connection
    );

    await CartItem.deleteByCartId(cart.id, connection);
    await Cart.deleteById(cart.id, connection);

    await connection.commit();

    res.status(201).json({
      orderId: order.id,
      orderNumber,
      total: totalAmount,
    });
  } catch (error) {
    if (transactionStarted) {
      await connection.rollback();
    }
    next(error);
  } finally {
    connection.release();
  }
}

async function getOrderByOrderNumber(req, res, next) {
  try {
    const order = await Order.findByOrderNumber(req.params.orderNumber);

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      throw error;
    }

    const items = await OrderItem.findByOrderId(order.id);

    res.json({
      order,
      items,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  placeOrder,
  getOrderByOrderNumber,
};
