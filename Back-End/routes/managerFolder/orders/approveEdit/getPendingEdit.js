//getPendingEdit.js
//responsible for getting the order and its pending changes from the DB.
//checks if the order changes can be approved.

const {
  rollbackEdit,
} = require("../../../employeeFolder/orders/editOrder/editTransaction");

//query for getting the order and its discount and points settings
const orderQuery = `
  select *,
    (select discount_percentage from promotions_settings
     where promotion_id=orders.promotion_id) as general_discount_percentage,
    (select max_redemption_percentage from points_settings
     limit 1) as max_redemption_percentage
  from orders
  where order_id=?
    and (status='PAID' or (status='CANCELED' and points_refunded=0))
  for update
`;

//rollback the transaction if the order changes cannot be approved
const sendApprovalError = (req, res, message) => {
  const error = new Error(message);
  error.status = 400;
  return rollbackEdit(error, req, res);
};

//get the active and pending order items
const getOrderItems = (req, res, next) => {
  const query = "select * from order_items where order_id=?";

  req.connection.query(query, [req.params.order_id], (err, items) => {
    if (err) return rollbackEdit(err, req, res);

    req.pendingItems = items.filter((item) => item.status === "Inactive");
    req.activeItems = items.filter((item) => item.status === "Active");

    if (!req.pendingItems.length)
      return sendApprovalError(req, res, "No pending changes");

    next();
  });
};

//get the order and its pending changes
const getPendingEdit = (req, res, next) => {
  req.connection.query(orderQuery, [req.params.order_id], (err, results) => {
    if (err) return rollbackEdit(err, req, res);

    if (!results.length)
      return sendApprovalError(req, res, "Order cannot be approved");

    req.order = results[0];
    getOrderItems(req, res, next);
  });
};

module.exports = getPendingEdit;
