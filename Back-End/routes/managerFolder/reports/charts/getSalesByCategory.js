//getSalesByCategory.js
//responsible for calculating sales by category and category type.
//prepares the sales data according to the selected date range.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//send an error response
const sendError = (res, message) => {
  return res.status(500).json({
    success: false,
    message,
  });
};

//get paid orders within the selected period
const getPaidOrders = (req, res, next) => {
  const { from, to } = req.query;
  const values = [];
  let query = `select order_id from orders
    where status in ('PAID','SHIPPED','COMPLETED')`;

  if (from) {
    query += " and created_at >=?";
    values.push(from);
  }
  if (to) {
    query += " and created_at < date_add(?, interval 1 day)";
    values.push(to);
  }
  db.query(query, values, (err, results) => {
    if (err) return sendError(res, "Couldn't get paid orders");
    req.orders = results;
    next();
  });
};

//get the active order items
const getOrderItems = (req, res, next) => {
  if (req.orders.length === 0) {
    req.orderItems = [];
    return next();
  }

  const orderIds = req.orders.map((order) => order.order_id);
  const query = `select product_id, total_price from order_items
    where order_id in (?) and status='Active'`;

  db.query(query, [orderIds], (err, results) => {
    if (err) return sendError(res, "Couldn't get order items");
    req.orderItems = results;
    next();
  });
};

//get product categories and types
const getProductCategories = (req, res, next) => {
  const query = `select product_id, category, type from inventory`;

  db.query(query, (err, results) => {
    if (err) return sendError(res, "Couldn't get product categories");

    req.products = results;
    next();
  });
};

//find or add a category to the sales array
const getCategory = (sales, product) => {
  let category = sales.find((c) => c.category === product.category);

  if (!category) {
    category = {
      category: product.category,
      sales: 0,
      types: [],
    };

    sales.push(category);
  }

  return category;
};

//find or add a category type
const getCategoryType = (category, product) => {
  let type = category.types.find((t) => t.type === (product.type || "Other"));

  if (!type) {
    type = {
      type: product.type || "Other",
      sales: 0,
    };

    category.types.push(type);
  }

  return type;
};

//add the item price to its category and category type sales
const addItemSales = (req, sales, item) => {
  const product = req.products.find((p) => p.product_id === item.product_id);

  if (!product) return;

  const category = getCategory(sales, product);
  category.sales += Number(item.total_price);

  const type = getCategoryType(category, product);
  type.sales += Number(item.total_price);
};

//calculate sales by category and category type
const calculateSalesByCategories = (req, res) => {
  const sales = [];

  req.orderItems.forEach((item) => {
    addItemSales(req, sales, item);
  });

  return res.status(200).json({
    success: true,
    sales,
  });
};

//sales by category chart route
router.get(
  "/salesByCategory",
  getPaidOrders,
  getOrderItems,
  getProductCategories,
  calculateSalesByCategories,
);

module.exports = router;
