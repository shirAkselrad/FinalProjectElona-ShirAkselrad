const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//getting products and their sales check periods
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
    if (err) return next(err);
    res.locals.products = results;
    next();
  });
};

//getting active order items from paid orders
const getOrderItems = (req, res, next) => {
  const query = `
    select oi.product_id, oi.quantity, o.created_at
    from order_items oi
    inner join orders o on oi.order_id = o.order_id
    where oi.status = 'Active'
      and oi.order_id in (
        select order_id from orders
        where status in ('PAID', 'SHIPPED', 'COMPLETED')
      )
  `;

  db.query(query, (err, results) => {
    if (err) return next(err);
    res.locals.orderItems = results;
    next();
  });
};

//checking if the product has valid sales targets
const validateSalesTarget = (product) => {
  const target = Number(product.min_sales);
  const days = Number(product.sales_check_days);

  return (
    product.sales_check_date &&
    Number.isFinite(target) &&
    target > 0 &&
    Number.isFinite(days) &&
    days > 0
  );
};

//calculating the sales monitoring period
const calculateSalesPeriod = (product) => {
  const checkDate = new Date(product.sales_check_date);
  if (isNaN(checkDate.getTime())) return null;

  checkDate.setHours(0, 0, 0, 0);

  const startDate = new Date(checkDate);
  startDate.setDate(startDate.getDate() - Number(product.sales_check_days));

  return { startDate, checkDate };
};

//counting sold units during the monitoring period
const calculateSoldUnits = (product, orderItems, period) => {
  let sold = 0;

  orderItems.forEach((item) => {
    if (String(item.product_id) !== String(product.product_id)) return;

    const orderDate = new Date(item.created_at);

    if (orderDate >= period.startDate && orderDate < period.checkDate)
      sold += Number(item.quantity);
  });

  return sold;
};

//calculating sales performance for each product
const calculateProductPerformance = (product, orderItems) => {
  if (!validateSalesTarget(product)) return null;

  const period = calculateSalesPeriod(product);
  if (!period) return null;

  const sold = calculateSoldUnits(product, orderItems, period);

  return {
    product_id: product.product_id,
    name: product.name,
    category: product.category,
    type: product.type,
    min_sales: Number(product.min_sales),
    sales_check_days: Number(product.sales_check_days),
    units_sold: sold,
  };
};

//calculating sales performance for all products
const calculateAllProductsPerformance = (products, orderItems) => {
  return products
    .map((product) => calculateProductPerformance(product, orderItems))
    .filter((product) => product !== null);
};

//checking category and type filters
const checkCategoryFilters = (product, filters) => {
  const { category, type } = filters;

  if (
    category &&
    category !== "All Categories" &&
    product.category !== category
  )
    return false;

  if (type && type !== "All Types" && product.type !== type) return false;

  return true;
};

//checking if a value is within the requested range
const checkRange = (value, min, max) => {
  if (min !== "" && min !== undefined && value < Number(min)) return false;

  if (max !== "" && max !== undefined && value > Number(max)) return false;

  return true;
};

//filtering sales performance results
const filterPerformance = (performance, filters) => {
  const { minDays, maxDays, minQuantity, maxQuantity } = filters;

  return performance.filter(
    (product) =>
      checkCategoryFilters(product, filters) &&
      checkRange(product.sales_check_days, minDays, maxDays) &&
      checkRange(product.units_sold, minQuantity, maxQuantity),
  );
};

//getting all available categories
const getCategoryOptions = (products) => {
  const categories = [];

  products.forEach((product) => {
    if (product.category && !categories.includes(product.category))
      categories.push(product.category);
  });

  return categories;
};

//getting available types according to the selected category
const getTypeOptions = (products, category) => {
  const types = [];

  if (!category || category === "All Categories") return types;

  products.forEach((product) => {
    if (
      product.category === category &&
      product.type &&
      !types.includes(product.type)
    )
      types.push(product.type);
  });

  return types;
};

//getting the maximum available value
const getMaxValue = (performance, field) => {
  return performance.reduce((max, product) => Math.max(max, product[field]), 0);
};

//calculating, filtering and sending sales performance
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

//sales performance route
router.get("/salesPerformance", getProducts, getOrderItems, sendPerformance);

module.exports = router;
