const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//this middleware validates the promotion dates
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
    return res.status(400).json({
      success: false,
      message: "Invalid promotion date range",
    });
  next();
};

//this middleware checks overlapping promotions
const checkOverlappingPromotions = (req, res, next) => {
  const { start_date, end_date } = req.body;
  const query = `select promotion_id from promotions_settings where start_date<? and end_date>?`;
  db.query(query, [end_date, start_date], (err, results) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Couldn't check promotion dates",
      });
    if (results.length > 0)
      return res.status(409).json({
        success: false,
        message: "The selected dates overlap another promotion",
      });
    next();
  });
};

//this middleware creates a new promotion
const createPromotion = (req, res, next) => {
  const { name, discount_percentage, min_order_price, start_date, end_date } =
    req.body;
  const query = `insert into promotions_settings (name, discount_percentage, min_order_price, start_date, end_date) values(?,?,?,?,?)`;
  db.query(
    query,
    [name, discount_percentage, min_order_price, start_date, end_date],
    (err, results) => {
      if (err)
        return res.status(500).json({
          success: false,
          message: "Couldn't add new promotion",
        });
        req.promotion_id=results.insertId;
        next(); 
    },
  );
};

router.post("/createPromotion", checkPromotionDates, checkOverlappingPromotions, createPromotion, (req, res) => {
  return res.status(201).json({
    success: true,
    message: "Promotion has been created successfully",
    promotion_id: req.promotion_id, ///returns promotion id
  });
});

module.exports = router;
