//checkout.js
//responsible for managing the checkout routes.
//includes starting the checkout process and getting the order summary.

const express = require("express");
const router = express.Router();

const startCheckout = require("./startCheckout");
const getOrderSummary = require("./getOrderSummary");

router.use("/", startCheckout);
router.use("/", getOrderSummary);

module.exports = router;
