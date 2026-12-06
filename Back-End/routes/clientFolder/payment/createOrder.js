//createOrder.js
//responsible for creating a PayPal order for payment.
//checks that the user is logged in and has a processing order.

const express = require("express");
const router = express.Router();

const {
  checkUserLoggedIn,
  getProcessingOrder,
} = require("./middlewares/paymentValidation");

const { createPayPalOrder } = require("./middlewares/paypalOperation");

//create a PayPal order
router.post(
  "/createOrder",
  checkUserLoggedIn, //check if the user is logged in
  getProcessingOrder, //get the client's processing order
  createPayPalOrder, //create the order in PayPal
);

module.exports = router;
