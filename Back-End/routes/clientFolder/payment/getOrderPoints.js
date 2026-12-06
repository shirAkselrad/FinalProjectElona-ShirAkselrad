//getOrderPoints.js
//responsible for getting the client's points after completing an order.
//returns the points used, earned, previous and current points balance.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//calculate and return the client's points
const sendOrderPoints = (res, order, user) => {
  const earned = Number(order.points_earned);
  const used = Number(order.points_used);
  const total = Number(user.points);
  const previous = Number((total + used - earned).toFixed(2));

  return res.status(200).json({
    success: true,
    points_before: previous,
    points_used: used,
    points_earned: earned,
    total_points: total,
  });
};

//get the client's current points
const getClientPoints = (res, email, order) => {
  const query = `
    select points
    from users
    where email=?
  `;

  db.query(query, [email], (err, users) => {
    if (err) return sendError(res, 500, "Couldn't get client points");

    if (!users.length) return sendError(res, 404, "Client not found");

    return sendOrderPoints(res, order, users[0]);
  });
};

//get the points used and earned in the order
const getOrderPoints = (req, res) => {
  const email = req.session.user?.email;
  if (!email) return sendError(res, 401, "User is not logged in");

  const query = `
    select points_earned, points_used
    from orders
    where order_id=?
      and client_email=?
      and status in ('PAID', 'SHIPPED', 'COMPLETED')
  `;

  db.query(query, [req.params.orderId, email], (err, orders) => {
    if (err) return sendError(res, 500, "Couldn't get order points");
    if (!orders.length) return sendError(res, 404, "Order not found");

    getClientPoints(res, email, orders[0]);
  });
};

router.get("/orders/:orderId/points", getOrderPoints);

module.exports = router;
