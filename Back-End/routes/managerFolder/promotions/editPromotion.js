const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//this middleware checks if the promotion can be edited
const checkPromotionStatus = (req, res, next) => {
  const { promotion_id } = req.body;
  const query = `select promotion_id from promotions_settings where promotion_id=? and start_date>now()`;
  db.query(query, [promotion_id], (err, results) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Couldn't check promotion status",
      });
    if (results.length === 0)
      return res.status(404).json({
        success: false,
        message: "Promotion not found or cannot be edited",
      });
    next();
  });
};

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
  const { promotion_id, start_date, end_date } = req.body;
  const query = `select promotion_id from promotions_settings where start_date<? and end_date >? and promotion_id!=?`;
  db.query(query, [end_date, start_date, promotion_id], (err, results) => {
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

//this middleware updates a scheduled promotion
const editPromotion = (req, res, next) => {
  const {
    promotion_id,
    name,
    discount_percentage,
    min_order_price,
    start_date,
    end_date,
  } = req.body;
  const query = `update promotions_settings set name=?, discount_percentage=?, min_order_price=?, start_date=?, end_date=? where promotion_id=? and start_date>now()`;
  db.query(
    query,
    [
      name,
      discount_percentage,
      min_order_price,
      start_date,
      end_date,
      promotion_id,
    ],
    (err, results) => {
      if (err)
        return res.status(500).json({
          success: false,
          message: "Couldn't edit promotion",
        });
      if (results.affectedRows === 0)
        return res.status(400).json({
          success: false,
          message: "Promotion not found or cannot be edited",
        });
      next();
    },
  );
};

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
