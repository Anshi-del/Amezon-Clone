const express = require("express");
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
} = require("../controllers/cartController");
const {
  requireFields,
  validatePositiveInteger,
} = require("../middleware/validateInput");

const router = express.Router();

router.get("/:sessionId", getCart);
router.post(
  "/",
  requireFields(["sessionId", "productId", "quantity"]),
  validatePositiveInteger("quantity"),
  addToCart
);
router.put(
  "/:cartItemId",
  requireFields(["sessionId", "quantity"]),
  validatePositiveInteger("quantity"),
  updateCartItem
);
router.delete(
  "/:cartItemId",
  requireFields(["sessionId"]),
  removeCartItem
);

module.exports = router;
