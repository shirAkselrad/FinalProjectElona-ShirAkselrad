//getSalesPerformance.js
//responsible for getting and displaying product sales performance.
//gets the products and order items and applies the selected filters.

const express = require("express");
const router = express.Router();

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

const calculateAllProductsPerformance = require("./calculateSalesPerformance");

const {
  filterPerformance,
  getCategoryOptions,
  getTypeOptions,
  getMaxValue,
} = require("./salesPerformanceFilters");

//return an error response
const sendError = (res, message) => {
  return res.status(500).json({
    success: false,
    message,
  });
};

//get the products and their sales targets
const getProducts = (req, res, next) => {
  const query = `
    select i.product_id, i.name, i.category, i.type,
           i.sales_check_date, i.min_sales, ct.sales_check_days
    from inventory i
    left join categories c on i.category = c.name
    left join category_types ct
      on ct.category_id = c.category_id and ct.name = i.type
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, "Couldn't get products");

    res.locals.products = results;
    next();
  });
};

//get the active order items
const getOrderItems = (req, res, next) => {
  const query = `
    select oi.product_id, oi.quantity, o.created_at
    from order_items oi
    inner join orders o on oi.order_id = o.order_id
    where o.status in ('PAID', 'SHIPPED', 'COMPLETED')
      and oi.status = 'Active'
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, "Couldn't get order items");

    res.locals.orderItems = results;
    next();
  });
};

//calculate and return the sales performance
const sendPerformance = (req, res) => {
  const { products, orderItems } = res.locals;
  const performance = calculateAllProductsPerformance(products, orderItems);
  const filtered = filterPerformance(performance, req.query);

  return res.status(200).json({
    success: true,
    performance: filtered,
    categories: getCategoryOptions(products),
    types: getTypeOptions(products, req.query.category),
    maxAvailableDays: getMaxValue(performance, "sales_check_days"),
    maxAvailableQuantity: getMaxValue(performance, "units_sold"),
  });
};

router.get("/salesPerformance", getProducts, getOrderItems, sendPerformance);

module.exports = router;
