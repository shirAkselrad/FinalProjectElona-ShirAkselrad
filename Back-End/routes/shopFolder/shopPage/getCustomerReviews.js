//getCustomerReviews.js
//responsible for getting customer reviews from the DB.
//calculates the total number of reviews and the average rating.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//get all customer reviews
const getCustomerReviews = (req, res, next) => {
  const query = `
    select review_id, rating, comment, created_at
    from order_reviews
    order by created_at desc
  `;

  db.query(query, (err, results) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Couldn't get customer reviews",
      });

    req.reviews = results;
    next();
  });
};

//calculate the average rating
function calculateAverageRating(reviews) {
  if (!reviews.length) return 0;

  const totalRating = reviews.reduce(
    (sum, review) => sum + Number(review.rating),
    0,
  );

  return Number((totalRating / reviews.length).toFixed(1));
}

//send the reviews and rating summary
const calculateReviews = (req, res) => {
  const reviews = req.reviews;
  const totalReviews = reviews.length;
  const avgRating = calculateAverageRating(reviews);

  return res.status(200).json({
    success: true,
    reviews,
    totalReviews,
    avgRating,
  });
};

router.get("/customerReviews", getCustomerReviews, calculateReviews);

module.exports = router;
