//getInventoryFilterOptions.js
//responsible for getting the inventory filter options.
//returns the product statuses and stock options to the FE.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();
const stockConditions = require("./stockConditions");

//send the filter options to the FE
const sendFilterOptions = (res, err, results) => {
  if (err) {
    console.error("Could not get filter options:", err);

    return res.status(500).json({
      success: false,
      message: "Couldn't get filter options",
    });
  }

  return res.status(200).json({
    success: true,
    statuses: results.map((item) => item.status),
    stocks: Object.keys(stockConditions),
  });
};

//get all inventory statuses without repeats
router.get("/inventory/filterOptions", (req, res) => {
  const query = `
    select distinct status
    from inventory
    where status is not null
    order by status
  `;

  db.query(query, (err, results) => {
    return sendFilterOptions(res, err, results);
  });
});

module.exports = router;
