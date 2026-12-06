//updateOrderStatus.js
//responsible for checking and updating the order status.
//also handles order cancellation and checks pending refunds.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();
const { sendStatusEmail } = require("./emails/sendStatusEmail");

const {
  cancelError,
  startCancellation,
  getCancellationItems,
  deletePendingReplacement,
  markItemsInactive,
  completeCancellation,
} = require("./orderCancellation");

//check if the new status is valid
const checkNewStatus = (req, res, next) => {
  if (!["SHIPPED", "COMPLETED", "CANCELED"].includes(req.body?.status))
    return res.status(400).json({
      success: false,
      message: "Invalid order status",
    });

  next();
};

//check if the order can move to the new status
const checkStatusTransition = (currentStatus, newStatus) => {
  return (
    (currentStatus === "PAID" && ["SHIPPED", "CANCELED"].includes(newStatus)) ||
    (currentStatus === "SHIPPED" && newStatus === "COMPLETED")
  );
};

//check the current order status
const checkOrderResults = (req, res, next, err, results) => {
  if (err) {
    console.error("Check order status error:", err);
    return cancelError(req, res, 500, "Couldn't check order status");
  }

  if (!results.length) return cancelError(req, res, 404, "Order not found");

  const currentStatus = results[0].status;

  if (!checkStatusTransition(currentStatus, req.body.status))
    return cancelError(req, res, 403, "Invalid order status transition");

  req.currentStatus = currentStatus;
  next();
};

//check if the order status can be updated
const checkOrderEditable = (req, res, next) => {
  const query = req.cancellationDb
    ? "select status from orders where order_id=? for update"
    : "select status from orders where order_id=?";

  const connection = req.cancellationDb || db;

  connection.query(query, [req.params.order_id], (err, results) => {
    return checkOrderResults(req, res, next, err, results);
  });
};

//check if the order has a pending refund
const checkPendingRefund = (req, res, next) => {
  if (req.body.status !== "SHIPPED") return next();

  const query = `
    select order_item_id from order_items
    where order_id=? and status='Inactive'
  `;

  db.query(query, [req.params.order_id], (err, results) => {
    if (err)
      return cancelError(req, res, 500, "Couldn't check pending refunds");

    if (results.length)
      return cancelError(
        req,
        res,
        409,
        "Cannot ship an order with a pending refund.",
      );

    next();
  });
};

//check the update query results
const checkUpdateResults = (req, res, next, err, result) => {
  if (err) {
    console.error("Update order status error:", err);
    return cancelError(req, res);
  }

  if (result.affectedRows !== 1)
    return cancelError(req, res, 409, "Order status couldn't be updated");

  next();
};

//update the order status in the DB
const updateStatus = (req, res, next) => {
  const { order_id } = req.params;
  const { status } = req.body;

  const query = `
    update orders
    set status=?
    where order_id=? and status=?
  `;

  const connection = req.cancellationDb || db;
  const values = [status, order_id, req.currentStatus];

  connection.query(query, values, (err, result) => {
    return checkUpdateResults(req, res, next, err, result);
  });
};

//send a success response
const sendSuccessResponse = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Order status updated successfully",
  });
};

//update order status route
router.put(
  "/orders/:order_id/status",
  checkNewStatus,
  startCancellation,
  checkOrderEditable,
  checkPendingRefund,
  getCancellationItems,
  deletePendingReplacement,
  markItemsInactive,
  updateStatus,
  completeCancellation,
  sendStatusEmail,
  sendSuccessResponse,
);

module.exports = router;
