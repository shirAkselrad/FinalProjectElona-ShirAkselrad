//getInventory.js
//responsible for getting inventory details from the DB.
//allows filtering and searching products in the inventory.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();
const stockConditions = require("./stockConditions");

//add category, type and status filters
const addInventoryFilters = (filters, conditions, params) => {
  const { category, type, status } = filters;

  if (category && category !== "All Categories") {
    conditions.push("category=?");
    params.push(category);
  }

  if (type && type !== "All Types") {
    conditions.push("type=?");
    params.push(type);
  }

  if (status && status !== "All Statuses") {
    conditions.push("status=?");
    params.push(status);
  }
};

//add the stock filter
const addStockFilter = (stock, conditions) => {
  if (stock && stockConditions[stock])
    conditions.push(`(${stockConditions[stock]})`);
};

//add the search condition
const addSearchFilter = (search, conditions, params) => {
  if (search?.trim()) {
    const searchValue = `%${search.trim()}%`;

    conditions.push(`(
      product_id like ? or
      name like ? or
      category like ? or
      type like ? or
      colors like ? or
      status like ? or
      price like ?
    )`);

    params.push(...Array(7).fill(searchValue));
  }
};

//build the inventory query
const buildInventoryQuery = (filters) => {
  let query = "select * from inventory";
  const conditions = [];
  const params = [];

  addInventoryFilters(filters, conditions, params);
  addStockFilter(filters.stock, conditions);
  addSearchFilter(filters.search, conditions, params);

  if (conditions.length > 0) query += ` where ${conditions.join(" and ")}`;

  return { query, params };
};

//send the inventory query results
const sendInventoryResults = (res, err, results) => {
  if (err) {
    console.error("Could not get inventory, error: ", err);

    return res.status(500).json({
      success: false,
      message: "Could not get inventory",
    });
  }

  return res.status(200).json({
    success: true,
    inventory: results,
  });
};

//get inventory by filters and search
const getInventory = (req, res) => {
  const { query, params } = buildInventoryQuery(req.query);

  db.query(query, params, (err, results) => {
    return sendInventoryResults(res, err, results);
  });
};

//inventory route
router.get("/inventory", getInventory);

module.exports = router;
