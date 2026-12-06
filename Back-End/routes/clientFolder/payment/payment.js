//payment.js
//responsible for managing the PayPal payment routes.
//includes creating, capturing, checking and recovering orders.

const express = require("express");
const router = express.Router();

const createOrder = require("./createOrder");
const captureOrder = require("./captureOrder");
const checkPayPalOrder = require("./checkPayPalOrder");
const recoverOrder = require("./recoverOrder");

router.use("/", createOrder);
router.use("/", captureOrder);
router.use("/", checkPayPalOrder);
router.use("/", recoverOrder);

module.exports = router;
