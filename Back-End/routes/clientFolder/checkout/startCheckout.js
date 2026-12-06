//startCheckout.js
//responsible for starting the checkout process.
//checks that the client has a cart and that it is not empty.

const express = require("express");
const router = express.Router();

const { checkingRole } = require("../cart/middlewares/cartRole");

const { checkExisitingCart } = require("../cart/middlewares/cartManagement");

const { getCartTotals } = require("../cart/middlewares/cartTotals");

//check if the cart is ready for checkout
const checkCartBeforeCheckout = (req, res, next) => {
  if (req.cartOrderId === null) {
    return res.status(404).json({
      success: false,
      message: "Cart not found",
    });
  }

  if (Number(req.cartTotals.total_items) <= 0) {
    return res.status(409).json({
      success: false,
      message: "Cannot checkout with an empty cart",
    });
  }

  next();
};

//send a success response
const sendCheckoutSuccess = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Order ready for checkout",
    order_id: req.cartOrderId,
  });
};

//start the checkout process
router.put(
  "/startCheckout",
  checkingRole, //check if the user is a client
  checkExisitingCart, //check if the client has a cart
  getCartTotals, //get the cart quantity and price
  checkCartBeforeCheckout, //check if the cart is ready for checkout
  sendCheckoutSuccess,
);

module.exports = router;
