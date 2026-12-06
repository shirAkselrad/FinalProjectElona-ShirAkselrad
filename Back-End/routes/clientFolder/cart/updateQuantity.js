//updateQuantity.js
//responsible for updating product quantities in the shopping cart.
//checks stock availability and updates the cart items and totals.

const express = require("express");
const router = express.Router();

const { checkingRole } = require("./middlewares/cartRole");

const {
  checkProduct,
  checkCartItemForUpdate,
} = require("./middlewares/cartValidation");

const { checkExisitingCart } = require("./middlewares/cartManagement");

const { updateCartItemQuantity } = require("./middlewares/cartItems");

const {
  calculateCartTotals,
  updateCartTotals,
} = require("./middlewares/cartTotals");

//update the product quantity in the cart
router.put(
  "/updateQuantity",
  checkingRole, //check if the user is a client
  checkProduct, //check product availability in stock
  checkExisitingCart, //check if the client has a cart
  checkCartItemForUpdate, //check if the product exists in the cart
  updateCartItemQuantity, //update the product quantity and total price
  calculateCartTotals, //calculate cart totals without points and shipping
  updateCartTotals, //save the updated cart totals
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Product Quantity updated successfully",
      total_items: req.cartTotals.total_items,
      total_price: req.cartTotals.total_price,
    });
  },
);

module.exports = router;
