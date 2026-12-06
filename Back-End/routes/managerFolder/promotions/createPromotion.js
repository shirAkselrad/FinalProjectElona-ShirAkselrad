//createPromotion.js
//responsible for creating a new promotion in the DB.
//checks the promotion dates and overlapping promotions.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//validate the promotion dates
const checkPromotionDates = (req, res, next) => {
  const { start_date, end_date } = req.body;
  const start = new Date(start_date);
  const end = new Date(end_date);

  if (
    !start_date ||
    !end_date ||
    isNaN(start.getTime()) ||
    isNaN(end.getTime()) ||
    start >= end
  )
    return sendError(res, 400, "Invalid promotion date range");

  next();
};

//check if the dates overlap another promotion
const checkOverlappingPromotions = (req, res, next) => {
  const { start_date, end_date } = req.body;
  const query = `select promotion_id from promotions_settings
    where start_date<? and end_date>?`;

  db.query(query, [end_date, start_date], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't check promotion dates");

    if (results.length > 0)
      return sendError(
        res,
        409,
        "The selected dates overlap another promotion",
      );

    next();
  });
};

//get the new promotion values
const getPromotionValues = (promotion) => {
  return [
    promotion.name,
    promotion.discount_percentage,
    promotion.min_order_price,
    promotion.start_date,
    promotion.end_date,
  ];
};

//create a new promotion in the DB
const createPromotion = (req, res, next) => {
  const query = `insert into promotions_settings
    (name, discount_percentage, min_order_price, start_date, end_date)
    values(?,?,?,?,?)`;

  const values = getPromotionValues(req.body);

  db.query(query, values, (err, results) => {
    if (err) return sendError(res, 500, "Couldn't add new promotion");

    req.promotion_id = results.insertId;
    next();
  });
};

//create promotion route
router.post(
  "/createPromotion",
  checkPromotionDates,
  checkOverlappingPromotions,
  createPromotion,
  (req, res) => {
    return res.status(201).json({
      success: true,
      message: "Promotion has been created successfully",
      promotion_id: req.promotion_id,
    });
  },
);

module.exports = router;
