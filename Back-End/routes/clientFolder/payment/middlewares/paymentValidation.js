//paymentValidation.js
//responsible for checking the required details before payment.
//checks the logged-in user, processing order and PayPal order ID.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//check if the user is logged in
const checkUserLoggedIn = (req, res, next) => {
  if (!req?.session?.user?.email)
    return sendError(res, 401, "User is not logged in");

  next();
};

//get the client's processing order
const getProcessingOrder = (req, res, next) => {
  const email = req.session.user.email;
  const query = `
    select * from orders
    where client_email=? and status='PROCESSING'
  `;

  db.query(query, [email], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get order details");

    if (results.length !== 1)
      return sendError(res, 409, "Expected exactly one processing order");

    req.order = results[0];
    next();
  });
};

//check if a PayPal order ID was provided
const checkPayPalOrderId = (req, res, next) => {
  const { paypal_order_id } = req.body || {};

  if (typeof paypal_order_id !== "string" || !paypal_order_id.trim())
    return sendError(res, 400, "PayPal order ID is required");

  next();
};

module.exports = {
  checkUserLoggedIn,
  getProcessingOrder,
  checkPayPalOrderId,
};
