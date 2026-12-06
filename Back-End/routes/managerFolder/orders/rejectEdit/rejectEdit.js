//rejectEdit.js
//responsible for connecting the middlewares for rejecting order changes.
//uses a transaction to save the rejection.

const express = require("express");
const router = express.Router();

const {
  startEditTransaction,
} = require("../../../employeeFolder/orders/editOrder/editTransaction");

const {
  getPendingItems,
  rejectEdit,
  commitRejection,
} = require("./rejectEditProcess");

//reject order changes
router.post(
  "/order/:order_id/rejectEdit",
  startEditTransaction, //start the transaction
  getPendingItems, //get the pending order items
  rejectEdit, //reject the order changes
  commitRejection, //commit the transaction
);

module.exports = router;
