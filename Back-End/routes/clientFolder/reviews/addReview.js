//addReview.js
//responsible for adding a new customer review.
//checks that the order is completed and has not been reviewed yet.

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

//check if the order belongs to the connected client and can be reviewed
const checkOrderStatus = (req, res, next) => {
  const { order_id } = req.body;
  const user = req.session?.user;

  if (!user || !user.email)
    return sendError(res, 401, "Login required");

  if (user.role !== "Client")
    return sendError(res, 403, "Access denied");

  const query = "select status from orders where order_id=? and client_email=?";

  db.query(query, [order_id, user.email], (err, results) => {
    if (err) return sendError(res, 500, "Data base error");

    if (results.length === 0)
      return sendError(res, 404, "Order not found");

    if (results[0].status !== "COMPLETED")
      return sendError(res, 400, "Only completed orders can be reviewed");

    next();
  });
};

//check if a review already exists for the order
const checkExistingReview = (req, res, next) => {
  const { order_id } = req.body;
  const query = "select review_id from order_reviews where order_id=?";

  db.query(query, [order_id], (err, results) => {
    if (err) return sendError(res, 500, "Data base error");

    if (results.length > 0)
      return sendError(res, 409, "A review already exists for this order");

    next();
  });
};

//save a new review in the DB
const saveReview = (req, res) => {
  const { order_id, rating, comment } = req.body;
  const query = `
    insert into order_reviews (order_id, rating, comment)
    values(?,?,?)
  `;

  db.query(query, [order_id, rating, comment], (err) => {
    if (err) return sendError(res, 500, "Data base error");

    return res.status(201).json({
      success: true,
      message: "Thank you for your review!",
    });
  });
};

//add a new customer review
router.post("/", checkOrderStatus, checkExistingReview, saveReview);

module.exports = router;
