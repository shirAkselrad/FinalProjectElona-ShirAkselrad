//editPromotion.js
//responsible for editing an existing scheduled promotion.
//checks the promotion status, dates and overlapping promotions.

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

//check if the promotion can be edited
const checkPromotionStatus = (req, res, next) => {
  const { promotion_id } = req.body;
  const query = `select promotion_id from promotions_settings
    where promotion_id=? and start_date>now()`;

  db.query(query, [promotion_id], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't check promotion status");

    if (results.length === 0)
      return sendError(res, 404, "Promotion not found or cannot be edited");

    next();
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
  const { promotion_id, start_date, end_date } = req.body;
  const query = `select promotion_id from promotions_settings
    where start_date<? and end_date>? and promotion_id!=?`;

  db.query(query, [end_date, start_date, promotion_id], (err, results) => {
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

//get the updated promotion values
const getPromotionValues = (promotion) => {
  return [
    promotion.name,
    promotion.discount_percentage,
    promotion.min_order_price,
    promotion.start_date,
    promotion.end_date,
    promotion.promotion_id,
  ];
};

//update the scheduled promotion in the DB
const editPromotion = (req, res, next) => {
  const query = `update promotions_settings
    set name=?, discount_percentage=?, min_order_price=?,
    start_date=?, end_date=?
    where promotion_id=? and start_date>now()`;

  const values = getPromotionValues(req.body);

  db.query(query, values, (err, results) => {
    if (err) return sendError(res, 500, "Couldn't edit promotion");

    if (results.affectedRows === 0)
      return sendError(res, 400, "Promotion not found or cannot be edited");

    next();
  });
};

//edit promotion route
router.put(
  "/editPromotion",
  checkPromotionStatus,
  checkPromotionDates,
  checkOverlappingPromotions,
  editPromotion,
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Promotion updated successfully",
    });
  },
);

module.exports = router;
