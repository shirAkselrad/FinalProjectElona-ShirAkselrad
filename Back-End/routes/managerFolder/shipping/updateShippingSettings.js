//updateShippingSettings.js
//responsible for updating the shipping settings in the DB.
//updates the shipping price and delivery time range.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//update the shipping settings
const updateShippingSettings = (req, res, next) => {
  const { shipping_price, min_delivery_days, max_delivery_days } = req.body;
  const query = `update shipping_settings set shipping_price=?, min_delivery_days=?, max_delivery_days=?`;

  db.query(
    query,
    [shipping_price, min_delivery_days, max_delivery_days],
    (err) => {
      if (err)
        return res.status(500).json({
          success: false,
          message: "Couldn't update shipping settings",
        });

      next();
    },
  );
};

//send a success response after updating the settings
router.put("/updateShippingSettings", updateShippingSettings, (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Shipping settings have been updated successfully",
  });
});

module.exports = router;
