//checkPayPalOrder.js
//responsible for checking the status of an existing PayPal order.
//checks that the user is logged in before getting the order status.

const express = require("express");
const router = express.Router();

const { checkUserLoggedIn } = require("./middlewares/paymentValidation");

const { checkPayPalOrderStatus } = require("./middlewares/paypalOperation");

// route for checking the PayPal order status
router.get(
  "/checkPayPalOrder/:paypalOrderId",
  checkUserLoggedIn,
  checkPayPalOrderStatus,
);

module.exports = router;
