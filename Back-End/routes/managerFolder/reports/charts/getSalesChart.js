//getSalesChart.js
//responsible for getting the sales data within the selected period.
//groups the sales by days or months according to the date range.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//choose the date format according to the selected period
const getDateFormat = (from, to) => {
  let dateFormat = "%Y-%m";

  if (from && to) {
    const days = (new Date(to) - new Date(from)) / (1000 * 60 * 60 * 24);
    if (days <= 31) dateFormat = "%Y-%m-%d";
  }

  return dateFormat;
};

//prepare the date filtering conditions
const getDateFilters = (from, to) => {
  let filters = "";
  const values = [];

  if (from) {
    filters += " and created_at >= ?";
    values.push(from);
  }

  if (to) {
    filters += " and created_at < date_add(?, interval 1 day)";
    values.push(to);
  }

  return { filters, values };
};

//check the sales query results
const checkSalesResults = (res, err, results) => {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't get sales charts",
    });

  return res.status(200).json({
    success: true,
    sales: results,
  });
};

//get sales according to the selected period
router.get("/salesChart", (req, res) => {
  const { from, to } = req.query;
  const dateFormat = getDateFormat(from, to);
  const { filters, values } = getDateFilters(from, to);

  let query = `select date_format(created_at, '${dateFormat}') as month,
    round(sum(final_price),2) as sales from orders
    where status in('PAID','SHIPPED','COMPLETED')`;

  query += filters;
  query += ` group by date_format(created_at, '${dateFormat}') order by month`;

  db.query(query, values, (err, results) => {
    return checkSalesResults(res, err, results);
  });
});

module.exports = router;
