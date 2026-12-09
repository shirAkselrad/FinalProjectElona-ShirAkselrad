//checkReview.js
//responsible for checking whether an order can be reviewed.
//checks client ownership, order status and existing reviews.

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

//check ownership, order status and existing review
const checkReviewStatus = (req, res) => {
  const { order_id } = req.params;
  const user = req.session?.user;

  if (!user || !user.email) return sendError(res, 401, "Login required");

  if (user.role !== "Client") return sendError(res, 403, "Access denied");

  const query = `
    select o.status, r.review_id
    from orders o
    left join order_reviews r on o.order_id=r.order_id
    where o.order_id=? and o.client_email=?
  `;

  db.query(query, [order_id, user.email], (err, results) => {
    if (err) return sendError(res, 500, "Data base error");

    if (results.length === 0)
      return sendError(res, 404, "This order is unavailable for review.");

    if (results[0].status !== "COMPLETED")
      return sendError(res, 400, "Only completed orders can be reviewed");

    return res.status(200).json({
      success: true,
      alreadyReviewed: results[0].review_id !== null,
    });
  });
};

router.get("/:order_id", checkReviewStatus);

module.exports = router;
