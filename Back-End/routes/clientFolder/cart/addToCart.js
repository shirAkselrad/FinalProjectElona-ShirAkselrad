//addToCart.js
//responsible for adding products to the client's shopping cart.
//checks product availability and updates the cart items and totals.

const express = require("express");
const router = express.Router();

const { checkingRole } = require("./middlewares/cartRole");

const {
  checkProduct,
  checkExistingCartItem,
} = require("./middlewares/cartValidation");

const {
  checkExisitingCart,
  createCartIfNeeded,
} = require("./middlewares/cartManagement");

const { addOrUpdateCartItem } = require("./middlewares/cartItems");

const {
  calculateCartTotals,
  updateCartTotals,
} = require("./middlewares/cartTotals");

//add a product to the shopping cart
router.post(
  "/addToCart",
  checkingRole, //check if the user is a client
  checkProduct, //check product availability in stock
  checkExisitingCart, //check if the client has a cart
  createCartIfNeeded, //create a cart if needed
  checkExistingCartItem, //check if the product is already in the cart
  addOrUpdateCartItem, //add the product or update its quantity
  calculateCartTotals, //calculate cart totals without points and shipping
  updateCartTotals, //save the updated cart totals
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      order_id: req.cartOrderId,
    });
  },
);

module.exports = router;
