//reviews.js
//responsible for managing the customer review routes.
//includes checking if a review can be added and adding a new review.

const express = require("express");
const router = express.Router();

const checkReview = require("./checkReview");
const addReview = require("./addReview");

router.use("/", checkReview);
router.use("/", addReview);

module.exports = router;
