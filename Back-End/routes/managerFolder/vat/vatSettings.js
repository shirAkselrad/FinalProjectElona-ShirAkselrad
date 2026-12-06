//vatSettings.js
//responsible for getting and updating VAT settings in the DB.
//checks the VAT percentage before updating the settings.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//check the VAT settings results
function checkVatResults(res, err, results) {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't get VAT settings",
    });

  if (!results.length)
    return res.status(404).json({
      success: false,
      message: "VAT settings not found",
    });

  return res.status(200).json({
    success: true,
    settings: results[0],
  });
}

//get VAT settings
const getVatSettings = (req, res) => {
  const query = `select vat_percentage from vat_settings where vat_id=1`;

  db.query(query, (err, results) => {
    return checkVatResults(res, err, results);
  });
};

//check if the VAT percentage is valid
function isValidVatPercentage(value) {
  const percentage = Number(value);

  return (
    value !== "" &&
    value != null &&
    Number.isFinite(percentage) &&
    percentage >= 0 &&
    percentage <= 100 &&
    Math.round(percentage * 100) / 100 === percentage
  );
}

//validate the VAT percentage
function checkVatPercentage(req, res, next) {
  if (!isValidVatPercentage(req.body.vat_percentage))
    return res.status(400).json({
      success: false,
      message: "Invalid VAT percentage",
    });

  next();
}

//check the VAT update results
function checkUpdateResults(res, err, results) {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't update VAT settings",
    });

  if (results.affectedRows !== 1)
    return res.status(404).json({
      success: false,
      message: "VAT settings not found",
    });

  return res.status(200).json({
    success: true,
    message: "VAT settings updated successfully!",
  });
}

//update VAT settings
const updateVatSettings = (req, res) => {
  const percentage = Number(req.body.vat_percentage);
  const query = `update vat_settings set vat_percentage=? where vat_id=1`;

  db.query(query, [percentage], (err, results) => {
    return checkUpdateResults(res, err, results);
  });
};

router.get("/vatSettings", getVatSettings);

router.put("/updateVatSettings", checkVatPercentage, updateVatSettings);

module.exports = router;
