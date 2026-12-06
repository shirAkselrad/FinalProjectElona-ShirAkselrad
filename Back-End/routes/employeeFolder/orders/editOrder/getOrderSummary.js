//getOrderSummary.js
//responsible for getting the order details and its products from the DB.
//also calculates the order totals and promotions discount.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//order details query
const orderSummaryQuery = `
  select order_id, status, total_items, total_price,
    points_used, points_earned, shipping, final_price,
    vat_percentage, promotion_id,
    min_delivery_date, max_delivery_date,

    (select discount_percentage
     from promotions_settings
     where promotion_id = orders.promotion_id)
    as general_discount_percentage,

    (select max_redemption_percentage
     from points_settings limit 1)
    as max_redemption_percentage

  from orders
  where order_id = ?
`;

//order items query
const orderItemsQuery = `
  select order_item_id, order_id, product_id,
    product_name, quantity,
    product_price as original_price,
    discount_percentage as discount,
    discounted_product_price as sale_price,
    total_price, status, replaces_order_item_id
  from order_items
  where order_id=?
  order by order_item_id
`;

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//get the order details
const getOrderSummary = (req, res, next) => {
  db.query(orderSummaryQuery, [req.params.order_id], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get order summary");

    if (results.length === 0) return sendError(res, 404, "Order not found");

    req.orderSummary = results[0];
    next();
  });
};

//get the order items
const getOrderSummaryItems = (req, res, next) => {
  db.query(orderItemsQuery, [req.params.order_id], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get order products");

    req.orderSummary.items = results;
    next();
  });
};

//round the value to two decimal places
const round = (value) => Number(value.toFixed(2));

//calculate the original total before discounts and order edits
const calculateOriginalTotal = (items) => {
  const originalItems = items.filter(
    (item) => item.replaces_order_item_id == null,
  );

  return originalItems.reduce(
    (sum, item) => sum + Number(item.original_price) * Number(item.quantity),
    0,
  );
};

//calculate the total after promotions
const calculateTotalAfterPromotions = (order) => {
  return (
    Number(order.final_price) -
    Number(order.shipping) +
    Number(order.points_used)
  );
};

//calculate the order summary totals
const calculateOrderSummary = (req, res, next) => {
  const order = req.orderSummary;

  const originalTotal = calculateOriginalTotal(order.items);
  const finalTotal = Number(order.final_price);
  const totalAfterPromotions = calculateTotalAfterPromotions(order);

  order.original_total = round(originalTotal);
  order.total_after_promotions = round(totalAfterPromotions);
  order.promotions_discount = round(originalTotal - totalAfterPromotions);
  order.final_total = round(finalTotal);

  next();
};

module.exports = {
  getOrderSummary,
  getOrderSummaryItems,
  calculateOrderSummary,
};
