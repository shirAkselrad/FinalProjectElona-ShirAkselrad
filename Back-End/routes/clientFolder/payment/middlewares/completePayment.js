//completePayment.js
//responsible for completing the order after a successful payment.
//updates the order status, delivery dates and client's points.

//prepare the values for updating the order
const getOrderStatusParams = (req) => {
  return [
    req.vatPercentage,
    req.shippingSettings.min_delivery_days,
    req.shippingSettings.min_delivery_days,
    req.shippingSettings.max_delivery_days,
    req.orderId,
    req.session.user.email,
  ];
};

//change the order status to PAID
const updateOrderStatus = (req, res, next) => {
  const query = `
    update orders
    set status='PAID', vat_percentage=?,
        min_delivery_date=date_add(date(created_at), interval ? day),
        max_delivery_date=date_add(
          date_add(date(created_at), interval ? day),
          interval ? day
        )
    where order_id=? and client_email=? and status='PROCESSING'
  `;

  req.paymentDb.query(query, getOrderStatusParams(req), (err, result) => {
    if (err) return next(err);
    if (result.affectedRows !== 1)
      return next(new Error("Couldn't update order status"));
    next();
  });
};

//calculate the points earned after payment
const calculateEarnedPoints = (req) => {
  const order = req.order;

  return Math.round(
    (Math.max(0, Number(order.final_price) - Number(order.shipping)) *
      Number(req.pointsSettings.earning_percentage)) /
      100,
  );
};

//update the client's points balance
const updatePointsBalance = (req, next, pointsUsed, earnedPoints) => {
  const query = `update users set points=points-?+? where email=?`;

  req.paymentDb.query(
    query,
    [pointsUsed, earnedPoints, req.session.user.email],
    (err, result) => {
      if (err) return next(err);
      if (result.affectedRows != 1)
        return next(new Error("Couldn't update client's points"));
      next();
    },
  );
};

//save the earned points in the order and update the client's points
const updateClientPoints = (req, res, next) => {
  const pointsUsed = Number(req.order.points_used);
  const earnedPoints = calculateEarnedPoints(req);

  const query =
    "update orders set points_earned=? where order_id=? and status='PAID'";

  req.paymentDb.query(query, [earnedPoints, req.orderId], (err, result) => {
    if (err) return next(err);
    if (result.affectedRows !== 1)
      return next(new Error("Couldn't save earned points"));

    updatePointsBalance(req, next, pointsUsed, earnedPoints);
  });
};

//return the completed order ID
const completedPayment = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Payment completed successfully",
    order_id: req.orderId,
  });
};

//get the current VAT percentage
const getVatPercentage = (req, res, next) => {
  const query = `select vat_percentage from vat_settings where vat_id=1`;

  req.paymentDb.query(query, (err, results) => {
    if (err) return next(err);
    if (!results.length) return next(new Error("VAT settings not found"));

    req.vatPercentage = Number(results[0].vat_percentage);
    next();
  });
};

module.exports = {
  getVatPercentage,
  updateOrderStatus,
  updateClientPoints,
  completedPayment,
};
