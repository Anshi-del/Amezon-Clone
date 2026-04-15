const express = require("express");
const {
  placeOrder,
  getOrderByOrderNumber,
} = require("../controllers/orderController");
const { requireFields } = require("../middleware/validateInput");

const router = express.Router();

router.post("/", requireFields(["sessionId", "shippingAddress"]), placeOrder);
router.get("/:orderNumber", getOrderByOrderNumber);

module.exports = router;
