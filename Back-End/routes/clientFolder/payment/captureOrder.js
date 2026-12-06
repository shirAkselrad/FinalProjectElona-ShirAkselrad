//captureOrder.js
//responsible for completing the PayPal payment process.
//includes payment verification, inventory updates, points and confirmation email.

const express = require("express");
const router = express.Router();

const { sendConfirmationEmail } = require("./middlewares/paymentEmail");

const {
  checkUserLoggedIn,
  getProcessingOrder,
  checkPayPalOrderId,
} = require("./middlewares/paymentValidation");

const {
  beginPaymentTransaction,
  commitPaymentTransaction,
  rollbackPaymentTransaction,
} = require("./middlewares/paymentTransaction");

const { verifyPayment } = require("./middlewares/paypalOperation");

const {
  getVatPercentage,
  updateOrderStatus,
  updateClientPoints,
  completedPayment,
} = require("./middlewares/completePayment");

const {
  getShippingSettings,
  getPointsSettings,
} = require("../checkout/middlewares/orderSettings");

const {
  getOrderItems,
  updateInventory,
  updateProductsStatus,
} = require("./middlewares/updateInventory");

//handle payment errors
const handlePaymentError = (err, req, res, next) => {
  console.error("Payment processing error: ", err);

  return res.status(500).json({
    success: false,
    message: "Payment processing failed. Please check your order status",
  });
};

//complete the payment process
router.post(
  "/captureOrder",
  checkUserLoggedIn, //check if the user is logged in
  checkPayPalOrderId, //check the PayPal order ID
  getProcessingOrder, //get the client's processing order
  getShippingSettings, //get the shipping settings
  getPointsSettings, //get the points settings
  verifyPayment, //verify the order, capture and check the payment
  beginPaymentTransaction, //start the DB transaction
  getVatPercentage, //get the current VAT percentage
  updateOrderStatus, //change the order status to PAID
  getOrderItems, //get all the order items
  updateInventory, //update product quantities
  updateProductsStatus, //update product statuses if needed
  updateClientPoints, //update the client's points
  commitPaymentTransaction, //commit the DB transaction
  sendConfirmationEmail, //send a payment confirmation email
  completedPayment, //return the completed order ID
  rollbackPaymentTransaction, //roll back the transaction on error
  handlePaymentError, //return a payment error response
);

module.exports = router;
