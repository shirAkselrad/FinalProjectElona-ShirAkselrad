//reviews.js
//responsible for managing the customer reviews routes.

const express = require("express");
const router = express.Router();

const getReviews = require("./getReviews");

router.use("/", getReviews);

module.exports = router;
