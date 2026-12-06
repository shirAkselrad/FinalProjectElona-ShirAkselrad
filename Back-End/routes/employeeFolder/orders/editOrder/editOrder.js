//editOrder.js
//responsible for connecting the order summary and order editing routes.
//includes the middlewares for editing an order using a transaction.

const express = require("express");
const router = express.Router();

const {
  getOrderSummary,
  getOrderSummaryItems,
  calculateOrderSummary,
} = require("./getOrderSummary");

const {
  checkOrderEditable,
  checkEditedProducts,
  checkPendingEdit,
  getOriginalItems,
} = require("./checkOrderEdit");

const { saveEditedItems, cancelEmptyOrder } = require("./saveEditedItems");

const {
  startEditTransaction,
  rollbackEdit,
  commitEdit,
} = require("./editTransaction");

//get the order summary
router.get(
  "/orders/:order_id/summary",
  getOrderSummary,
  getOrderSummaryItems,
  calculateOrderSummary,
  (req, res) => {
    return res.status(200).json({
      success: true,
      order: req.orderSummary,
    });
  },
);

//edit the selected order
router.post(
  "/orders/:order_id/edit",
  checkEditedProducts,
  startEditTransaction,
  checkOrderEditable,
  checkPendingEdit,
  getOriginalItems,
  saveEditedItems,
  cancelEmptyOrder,
  commitEdit,
);

module.exports = router;
module.exports.startEditTransaction = startEditTransaction;
module.exports.rollbackEdit = rollbackEdit;
