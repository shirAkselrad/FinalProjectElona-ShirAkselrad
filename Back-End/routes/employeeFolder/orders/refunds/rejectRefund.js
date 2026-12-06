//rejectRefund.js
//responsible for rejecting refunds for canceled orders.
//changes the order and its items back to their previous statuses.

const { refundError } = require("./refundsTransaction");

//check if the canceled order can be restored
const checkRejectedRefund = (req, res, next) => {
  const query = `
    select order_id from orders
    where order_id=? and status='CANCELED' and points_refunded=0
    for update
  `;

  req.connection.query(query, [req.params.order_id], (err, result) => {
    if (err) return refundError(req, res);

    if (!result.length)
      return refundError(req, res, 409, "Order cannot be restored");

    next();
  });
};

//change the order status back to PAID
const restoreOrderStatus = (req, res, next) => {
  const query = `
    update orders
    set status='PAID'
    where order_id=? and status='CANCELED' and points_refunded=0
  `;

  req.connection.query(query, [req.params.order_id], (err, result) => {
    if (err || result.affectedRows !== 1) return refundError(req, res);

    next();
  });
};

//change all inactive items back to active
const rejectRefund = (req, res, next) => {
  const query = `
    update order_items
    set status='Active'
    where order_id=? and status='Inactive'
  `;

  req.connection.query(query, [req.params.order_id], (err) => {
    if (err) return refundError(req, res);

    restoreOrderStatus(req, res, next);
  });
};

module.exports = {
  checkRejectedRefund,
  rejectRefund,
};
