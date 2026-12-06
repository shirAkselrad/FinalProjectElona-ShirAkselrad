//orderDetails.js
//responsible for getting the client's points and processing order.
//saves the client's points and order ID for the checkout process.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//get the client's points
const getClientsPoints = (req, res, next) => {
  const query = "select points from users where email=?";

  db.query(query, [req.session.user.email], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get client points");

    if (results.length === 0) return sendError(res, 404, "Client not found");

    req.clientPoints = Number(results[0].points) || 0;
    next();
  });
};

//get the client's processing order
const checkProcessingOrder = (req, res, next) => {
  const query = `
    select order_id from orders
    where client_email=? and status='PROCESSING'
    limit 1
  `;

  db.query(query, [req.session.user.email], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get processing order");

    if (results.length === 0)
      return sendError(res, 404, "Processing order not found");

    req.cartOrderId = results[0].order_id;
    next();
  });
};

module.exports = {
  getClientsPoints,
  checkProcessingOrder,
};
