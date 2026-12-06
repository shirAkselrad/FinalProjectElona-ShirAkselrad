//recoverOrder.js
//responsible for recovering an existing PayPal payment.
//completes the order in the system if the payment was already made.

const express = require("express");
const router = express.Router();

const { sendConfirmationEmail } = require("./middlewares/paymentEmail");

const {
  getOrderItems,
  updateInventory,
  updateProductsStatus,
} = require("./middlewares/updateInventory");

const {
  getShippingSettings,
  getPointsSettings,
} = require("../checkout/middlewares/orderSettings");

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

const {
  getVatPercentage,
  updateOrderStatus,
  updateClientPoints,
  completedPayment,
} = require("./middlewares/completePayment");

const { recoverPayPalOrder } = require("./middlewares/paypalOperation");

//handle payment errors
const handlePaymentError = (err, req, res, next) => {
  console.error("Payment processing error: ", err);

  return res.status(500).json({
    success: false,
    message: "Payment processing failed. Please check your order status",
  });
};

//recover an existing PayPal payment
router.post(
  "/recoverOrder",
  checkUserLoggedIn, //check if the user is logged in
  checkPayPalOrderId, //check the PayPal order ID
  getProcessingOrder, //get the client's processing order
  getShippingSettings, //get the shipping settings
  getPointsSettings, //get the points settings
  recoverPayPalOrder, //check if the payment was already completed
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
