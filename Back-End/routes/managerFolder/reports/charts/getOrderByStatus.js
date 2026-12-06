//getOrderByStatus.js
//responsible for getting the number of orders by status.
//filters the orders according to the selected date range.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//prepare the date filtering conditions
const getDateFilters = (from, to) => {
  const conditions = [];
  const values = [];

  if (from) {
    conditions.push("created_at >= ?");
    values.push(from);
  }
  if (to) {
    conditions.push("created_at < date_add(?, interval 1 day)");
    values.push(to);
  }

  return { conditions, values };
};

//check the query results and return the chart data
const checkOrdersResults = (res, err, results) => {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't get orders by status",
    });

  return res.status(200).json({
    success: true,
    orders: results,
  });
};

//get orders grouped by status within the selected period
router.get("/ordersByStatus", (req, res) => {
  const { from, to } = req.query;
  const { conditions, values } = getDateFilters(from, to);

  let query = `select status, count(*) as orders from orders`;

  if (conditions.length > 0) query += " where " + conditions.join(" and ");

  query += " group by status order by orders desc";

  db.query(query, values, (err, results) => {
    return checkOrdersResults(res, err, results);
  });
});

module.exports = router;
