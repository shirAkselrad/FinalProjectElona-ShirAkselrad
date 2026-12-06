//getCart.js
//responsible for getting the client's shopping cart.
//returns the cart items, total quantity and total price.

const express = require("express");
const router = express.Router();

const { checkingRole } = require("./middlewares/cartRole");
const { checkExisitingCart } = require("./middlewares/cartManagement");
const { getCartItems } = require("./middlewares/cartItems");
const { getCartTotals } = require("./middlewares/cartTotals");

//get the client's shopping cart
router.get(
  "/getCart",
  checkingRole, //check if the user is a client
  checkExisitingCart, //check if the client has a cart
  getCartItems, //get all the cart items
  getCartTotals, //get the total quantity and price
  (req, res) => {
    return res.status(200).json({
      success: true,
      order_id: req.cartOrderId,
      items: req.cartItems,
      total_items: req.cartTotals.total_items,
      total_price: req.cartTotals.total_price,
    });
  },
);

module.exports = router;
