//getBestSellingProducts.js
//responsible for getting the 10 best selling products within the selected period.
//prepares the products names and sold quantities for the chart.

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

//get the 10 best selling products
const getSoldProducts = (req, res, next) => {
  if (req.orders.length === 0) {
    req.soldProducts = [];
    return next();
  }

  const orderIds = req.orders.map((order) => order.order_id);
  const query = `select product_id, max(product_name) as product_name,
    sum(quantity) as quantity from order_items
    where order_id in (?) and status='Active'
    group by product_id
    order by quantity desc limit 10`;

  db.query(query, [orderIds], (err, results) => {
    if (err) return sendError(res, "Couldn't get sold products");
    req.soldProducts = results;
    next();
  });
};

//get the current names of the best selling products
const getProductNames = (req, res, next) => {
  if (req.soldProducts.length === 0) {
    req.products = [];
    return next();
  }

  const productsId = req.soldProducts.map((product) => product.product_id);
  const query = `select product_id, name from inventory
    where product_id in (?)`;

  db.query(query, [productsId], (err, results) => {
    if (err) return sendError(res, "Couldn't get product names");
    req.products = results;
    next();
  });
};

//prepare the products data for the chart
const calculateBestSellingProducts = (req, res) => {
  const products = req.soldProducts.map((item) => {
    const product = req.products.find((p) => p.product_id === item.product_id);
    return {
      product: product?.name || item.product_name,
      quantity: Number(item.quantity),
    };
  });

  return res.status(200).json({
    success: true,
    products,
  });
};

//best selling products chart route
router.get(
  "/bestSellingProducts",
  getPaidOrders,
  getSoldProducts,
  getProductNames,
  calculateBestSellingProducts,
);

module.exports = router;
