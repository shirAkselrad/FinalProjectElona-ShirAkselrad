//saveApprovedEdit.js
//responsible for saving the approved order changes and client points.
//commits the transaction and sends the confirmation email.

const {
  rollbackEdit,
} = require("../../../employeeFolder/orders/editOrder/editTransaction");

const approveEdit = require("./approveOrderItems");
const calculateApprovedEdit = require("./calculateApprovedEdit");
const sendApprovedOrderEmail = require("./sendApprovedOrderEmail");

//keep the original financial details in a full cancellation
const fullCancellationQuery = `
  update orders
  set points_refunded=1, points_earned=0
  where order_id=? and status='CANCELED' and points_refunded=0
`;

//update the order details after a partial cancellation
const updateOrderQuery = `
  update orders
  set total_items=?, total_price=?, points_used=?,
      final_price=?, points_earned=?
  where order_id=? and status='PAID'
`;

//update the client points
const pointsQuery = `
  update users
  set points=points+?
  where email=?
`;

//handle an invalid points calculation
const rollbackInvalidPoints = (req, res) => {
  const error = new Error("Invalid points calculation");
  error.status = 400;
  return rollbackEdit(error, req, res);
};

//get the values for the order update query
const getOrderParams = (data, orderId) => {
  const { totals, payment, newEarned } = data;

  if (totals.isFullCancellation) return [orderId];

  return [
    totals.totalItems,
    totals.productsTotal,
    payment.pointsUsed,
    payment.finalPrice,
    newEarned,
    orderId,
  ];
};

//prepare the refund details for the response and email
const setRefundDetails = (req, data) => {
  const { totals, previous, payment, changes, pointsDifference } = data;

  req.refund = changes.refund;

  req.emailSummary = {
    original_total: previous.oldFinalPrice,
    updated_total: payment.finalPrice,
    refund_points: changes.refund,
    returned_points: changes.returnedPoints,
    reversed_earned_points: changes.earnedToRemove,
    total_points_change: pointsDifference,
    is_full_cancellation: totals.isFullCancellation,
    client_email: req.order.client_email,
  };
};

//save the changes in the client points
const updateClientPoints = (req, res, next, data) => {
  req.connection.query(
    pointsQuery,
    [data.pointsDifference, req.order.client_email],
    (err, result) => {
      if (err) return rollbackEdit(err, req, res);

      if (result.affectedRows !== 1)
        return rollbackEdit(
          new Error("Couldn't update client's points"),
          req,
          res,
        );

      setRefundDetails(req, data);
      next();
    },
  );
};

//calculate and save the updated order details and points
const updateOrderAndPoints = (req, res, next) => {
  const data = calculateApprovedEdit(req);

  if (!data) return rollbackInvalidPoints(req, res);

  const query = data.totals.isFullCancellation
    ? fullCancellationQuery
    : updateOrderQuery;

  const params = getOrderParams(data, req.params.order_id);

  req.connection.query(query, params, (err, result) => {
    if (err) return rollbackEdit(err, req, res);

    if (result.affectedRows !== 1)
      return rollbackEdit(new Error("Couldn't update order"), req, res);

    updateClientPoints(req, res, next, data);
  });
};

//send the order update confirmation email
const sendApprovalEmail = (req) => {
  sendApprovedOrderEmail(req.params.order_id, req.emailSummary).catch(
    (error) => {
      console.error("Couldn't send order update email:", error);
    },
  );
};

//commit the transaction after all changes were saved
const commitApproval = (req, res) => {
  req.connection.commit((err) => {
    if (err) return rollbackEdit(err, req, res);

    req.connection.release();
    sendApprovalEmail(req);

    return res.status(200).json({
      success: true,
      message: "Order edit approved successfully",
      refund: req.refund,
    });
  });
};

module.exports = {
  approveEdit,
  updateOrderAndPoints,
  commitApproval,
};
