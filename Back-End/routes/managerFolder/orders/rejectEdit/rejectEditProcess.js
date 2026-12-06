//rejectEditProcess.js
//responsible for rejecting order changes and restoring the original items.
//restores the order status if a full cancellation is rejected.

const {
  rollbackEdit,
} = require("../../../employeeFolder/orders/editOrder/editTransaction");

//rollback the transaction if the order changes cannot be rejected
const sendRejectionError = (req, res, message) => {
  const error = new Error(message);
  error.status = 400;
  return rollbackEdit(error, req, res);
};

//get the IDs of the pending order items
const getPendingItemIds = (req, res, next) => {
  const query = `select order_item_id from order_items
    where order_id=? and status='Inactive'`;

  req.connection.query(query, [req.params.order_id], (err, results) => {
    if (err) return rollbackEdit(err, req, res);

    if (!results.length)
      return sendRejectionError(req, res, "No pending order edit");

    req.pendingIds = results.map((item) => item.order_item_id);
    next();
  });
};

//check if the order changes can be rejected
const getPendingItems = (req, res, next) => {
  const query = `select status from orders
    where order_id=? and (status='PAID' or
    (status='CANCELED' and points_refunded=0)) for update`;

  req.connection.query(query, [req.params.order_id], (err, orders) => {
    if (err) return rollbackEdit(err, req, res);

    if (!orders.length)
      return sendRejectionError(req, res, "Order cannot be rejected");

    req.isCanceled = orders[0].status === "CANCELED";
    getPendingItemIds(req, res, next);
  });
};

//restore the order status after rejecting a full cancellation
const restoreOrderStatus = (req, res, next) => {
  if (!req.isCanceled) return next();

  const query = `update orders set status='PAID'
    where order_id=? and status='CANCELED' and points_refunded=0`;

  req.connection.query(query, [req.params.order_id], (err, result) => {
    if (err) return rollbackEdit(err, req, res);

    if (result.affectedRows !== 1)
      return rollbackEdit(new Error("Couldn't restore order status"), req, res);

    next();
  });
};

//restore the original order items to Active
const restoreOriginalItems = (req, res, next) => {
  const query = `update order_items set status='Active'
    where order_id=? and status='Inactive' and order_item_id in (?)`;

  req.connection.query(
    query,
    [req.params.order_id, req.pendingIds],
    (err, result) => {
      if (err) return rollbackEdit(err, req, res);

      if (result.affectedRows !== req.pendingIds.length)
        return rollbackEdit(
          new Error("Couldn't restore original items"),
          req,
          res,
        );
      restoreOrderStatus(req, res, next);
    },
  );
};

//delete the replacement items and restore the original ones
const rejectEdit = (req, res, next) => {
  const query = `delete from order_items where order_id=?
    and status='Active' and replaces_order_item_id in (?)`;

  req.connection.query(query, [req.params.order_id, req.pendingIds], (err) => {
    if (err) return rollbackEdit(err, req, res);

    restoreOriginalItems(req, res, next);
  });
};

//commit the transaction after rejecting the order changes
const commitRejection = (req, res) => {
  req.connection.commit((err) => {
    if (err) return rollbackEdit(err, req, res);

    req.connection.release();

    res.status(200).json({
      success: true,
      message: "Order edit rejected successfully",
    });
  });
};

module.exports = {
  getPendingItems,
  rejectEdit,
  commitRejection,
};
