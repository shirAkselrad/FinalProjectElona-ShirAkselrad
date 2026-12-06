//approveEdit.js
//responsible for connecting the middlewares for approving order changes.
//includes approving changes, updating order details and client points.

const express = require("express");
const router = express.Router();

const {
  startEditTransaction,
} = require("../../../employeeFolder/orders/editOrder/editTransaction");

const getPendingEdit = require("./getPendingEdit");

const {
  approveEdit,
  updateOrderAndPoints,
  commitApproval,
} = require("./saveApprovedEdit");

//approve order changes
router.post(
  "/order/:order_id/approveEdit",
  startEditTransaction, //start the transaction
  getPendingEdit, //get the pending order changes
  approveEdit, //approve the order changes
  updateOrderAndPoints, //update the order details and client points
  commitApproval, //commit the transaction
);

module.exports = router;
