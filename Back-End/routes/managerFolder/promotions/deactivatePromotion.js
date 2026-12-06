//deactivatePromotion.js
//responsible for ending an active promotion.
//updates the promotion end date to the current date and time.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//deactivate the selected promotion
const deactivatePromotion = (req, res, next) => {
  const { promotion_id } = req.body;
  const query = `update promotions_settings set end_date=now()
    where promotion_id=? and start_date<=now() and end_date>now()`;

  db.query(query, [promotion_id], (err, results) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Couldn't deactivate promotion",
      });
    if (results.affectedRows === 0)
      return res.status(404).json({
        success: false,
        message: "Promotion not found",
      });
    next();
  });
};

//deactivate promotion route
router.put("/deactivatePromotion", deactivatePromotion, (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Promotion deactivated successfully",
  });
});

module.exports = router;
