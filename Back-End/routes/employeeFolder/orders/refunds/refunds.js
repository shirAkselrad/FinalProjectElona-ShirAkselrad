//refunds.js
//responsible for connecting the refund routes.
//also gets all orders waiting for refund approval.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

const { startRefund, completeRefund } = require("./refundsTransaction");

const {
  checkRefund,
  checkRefundItems,
  restoreInventory,
  refundPoints,
  markItemsRefunded,
  markRefunded,
  sendRefundEmail,
} = require("./approveRefund");

const { checkRejectedRefund, rejectRefund } = require("./rejectRefund");

//get pending refunds query
const pendingRefundsQuery = `
  select order_id, client_email, final_price, created_at
  from orders
  where status='CANCELED' and points_refunded=0
  order by order_id desc
`;

//get all orders waiting for refund
const getPendingRefunds = (req, res, next) => {
  db.query(pendingRefundsQuery, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Couldn't get pending refunds",
      });
    }

    req.pendingRefunds = results;
    next();
  });
};

//approve refund route
router.put(
  "/orders/:order_id/approveRefund",
  startRefund,
  checkRefund,
  checkRefundItems,
  restoreInventory,
  refundPoints,
  markItemsRefunded,
  markRefunded,
  completeRefund,
  sendRefundEmail,
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Order refunded successfully",
    });
  },
);

//reject refund route
router.put(
  "/orders/:order_id/rejectRefund",
  startRefund,
  checkRejectedRefund,
  rejectRefund,
  completeRefund,
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Order cancellation rejected successfully",
    });
  },
);

//return pending refunds to the FE
router.get("/pendingRefunds", getPendingRefunds, (req, res) => {
  return res.status(200).json({
    success: true,
    refunds: req.pendingRefunds,
  });
});

module.exports = router;
