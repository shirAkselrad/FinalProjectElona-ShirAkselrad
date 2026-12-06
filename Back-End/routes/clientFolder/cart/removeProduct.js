//removeProduct.js
//responsible for removing products from the client's shopping cart.
//updates the cart totals and deletes the cart if it becomes empty.

const express = require("express");
const router = express.Router();

const { checkingRole } = require("./middlewares/cartRole");

const {
  checkExisitingCart,
  deleteEmptyCart,
  checkIfCartDeleted,
} = require("./middlewares/cartManagement");

const { removeCartItem } = require("./middlewares/cartItems");

const {
  calculateCartTotals,
  updateCartTotals,
} = require("./middlewares/cartTotals");

//remove a product from the shopping cart
router.delete(
  "/removeProduct",
  checkingRole, //check if the user is a client
  checkExisitingCart, //check if the client has a cart
  removeCartItem, //remove the selected product from the cart
  calculateCartTotals, //calculate the updated quantity and price
  deleteEmptyCart, //delete the cart if there are no products left
  checkIfCartDeleted, //reset the cart details if the cart was deleted
  updateCartTotals, //update cart totals without points and shipping
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Product removed from cart successfully",
      total_items: req.cartTotals.total_items,
      total_price: req.cartTotals.total_price,
    });
  },
);

module.exports = router;
