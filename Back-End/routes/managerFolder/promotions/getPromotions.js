const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//this middleware gets all promotions
const getPromotions = (req, res) => {
  const query = `select promotion_id, name, discount_percentage, min_order_price, start_date, end_date, 
  case
  when start_date > now() then 'Scheduled'
  when end_date <= now() then 'Ended'
  else 'Active'
  end as status
  from promotions_settings`;
  db.query(query, (err, results) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Couldn't get promotions",
      });
    return res.status(200).json({
      success: true,
      promotions: results,
    });
  });
};


router.get(
  "/getGeneralPromotions",
  getPromotions,
);

module.exports = router;
