//getOrderSummary.js
//responsible for getting and calculating the order summary.
//includes shipping, points, promotions and the final order price.

const express = require("express");
const router = express.Router();

const { checkingRole } = require("../cart/middlewares/cartRole");

const { getCartItems } = require("../cart/middlewares/cartItems");

const { getCartTotals } = require("../cart/middlewares/cartTotals");

const {
  getClientsPoints,
  checkProcessingOrder,
} = require("./middlewares/orderDetails");

const {
  calculateOrderSummary,
  saveOrderSummary,
} = require("./middlewares/orderSummary");

const {
  getShippingSettings,
  getPointsSettings,
  getActivePromotion,
} = require("./middlewares/orderSettings");

//get the order summary before payment
router.get(
  "/getOrderSummary",
  checkingRole, //check if the user is a client
  checkProcessingOrder, //get the processing order ID
  getCartItems, //get all the cart items
  getCartTotals, //get the cart quantity and price
  getClientsPoints, //get the client's available points
  getShippingSettings, //get the current shipping settings
  getPointsSettings, //get the current points settings
  getActivePromotion, //get the active promotion if one exists
  calculateOrderSummary, //calculate the order summary
  saveOrderSummary, //save the calculated order summary in the DB
  (req, res) => {
    return res.status(200).json({
      success: true,
      order_id: req.cartOrderId,
      items: req.cartItems,
      total_items: req.cartTotals.total_items,
      ...req.orderSummary,
    });
  },
);

module.exports = router;
