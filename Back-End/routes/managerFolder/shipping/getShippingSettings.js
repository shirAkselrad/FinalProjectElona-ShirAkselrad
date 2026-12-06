//getShippingSettings.js
//responsible for getting the shipping settings from the DB.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//get the shipping settings
const getShippingSettings = (req, res) => {
  db.query("select * from shipping_settings", (err, results) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Couldn't get shipping settings",
      });

    return res.status(200).json({
      success: true,
      settings: results[0],
    });
  });
};

router.get("/shippingSettings", getShippingSettings);

module.exports = router;
