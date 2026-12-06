//getReviews.js
//responsible for getting all customer reviews from the DB.
//matches each review with the client's email and full name.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//handle errors
function sendError(res, err, functionName, message) {
  console.error(`Error in ${functionName}:`, err);

  return res.status(500).json({
    success: false,
    message,
  });
}

//get all customer reviews
const getReviews = (req, res, next) => {
  const query = "select * from order_reviews order by created_at desc";

  db.query(query, (err, results) => {
    if (err) return sendError(res, err, "getReviews", "Couldn't get reviews");

    req.reviews = results;
    next();
  });
};

//match each review with the client's email
function matchReviewEmails(reviews, orders) {
  return reviews.map((review) => {
    const order = orders.find((order) => order.order_id === review.order_id);

    return {
      ...review,
      client_email: order?.client_email ?? null,
    };
  });
}

//get the clients emails
const getReviewEmails = (req, res, next) => {
  if (req.reviews.length === 0) return next();

  const orderIds = req.reviews.map((review) => review.order_id);

  const query =
    "select order_id, client_email from orders where order_id in (?)";

  db.query(query, [orderIds], (err, results) => {
    if (err)
      return sendError(
        res,
        err,
        "getReviewEmails",
        "Couldn't get review orders",
      );

    req.reviews = matchReviewEmails(req.reviews, results);
    next();
  });
};

//match each review with the client's full name
function matchReviewClients(reviews, clients) {
  return reviews.map((review) => {
    const client = clients.find(
      (client) => client.email === review.client_email,
    );

    return {
      ...review,
      first_name: client?.first_name ?? null,
      last_name: client?.last_name ?? null,
    };
  });
}

//get the clients emails from the reviews
function getClientEmails(reviews) {
  return reviews.map((review) => review.client_email).filter(Boolean);
}

//get the clients names
const getReviewClients = (req, res, next) => {
  const emails = getClientEmails(req.reviews);
  if (emails.length === 0) return next();

  const query =
    "select email, first_name, last_name from users where email in (?)";

  db.query(query, [emails], (err, results) => {
    if (err)
      return sendError(
        res,
        err,
        "getReviewClients",
        "Couldn't get review clients",
      );

    req.reviews = matchReviewClients(req.reviews, results);
    next();
  });
};

//get all customer reviews
router.get(
  "/reviews",
  getReviews,
  getReviewEmails,
  getReviewClients,
  (req, res) => {
    return res.status(200).json({
      success: true,
      reviews: req.reviews,
    });
  },
);

module.exports = router;
