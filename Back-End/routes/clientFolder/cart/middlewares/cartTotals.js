//cartTotals.js
//responsible for calculating, updating and getting cart totals.
//handles the total quantity and price before points and shipping.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message: message,
  });
};

//calculate the total quantity and price of the cart
const calculateCartTotals = (req, res, next) => {
  const query = `
    select coalesce(sum(quantity),0) as total_items,
           coalesce(sum(total_price),0) as total_price
    from order_items
    where order_id=?
  `;
  db.query(query, [req.cartOrderId], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't calculate cart totals");
    req.cartTotals = results[0];
    next();
  });
};

//prepare the cart totals parameters
const getCartTotalsParams = (req) => {
  return [
    req.cartTotals.total_items,
    req.cartTotals.total_price,
    req.cartTotals.total_price,
    req.cartOrderId,
  ];
};

//update the cart totals in the DB
const updateCartTotals = (req, res, next) => {
  const query = `
    update orders
    set total_items=?, total_price=?, shipping=0,
        final_price=?, points_used=0
    where order_id=? and status='PROCESSING'
  `;
  db.query(query, getCartTotalsParams(req), (err, results) => {
    if (err) return sendError(res, 500, "Couldn't update cart totals");
    if (results.affectedRows === 0)
      return sendError(res, 409, "Cart is not available");
    next();
  });
};

//get the current cart totals
const getCartTotals = (req, res, next) => {
  if (req.cartOrderId === null) {
    req.cartTotals = { total_items: 0, total_price: 0 };
    return next();
  }
  const query = `
    select total_items, total_price, shipping, final_price
    from orders
    where order_id=?
  `;
  db.query(query, [req.cartOrderId], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get cart totals");
    if (results.length === 0)
      return sendError(res, 409, "Cart is not available");
    req.cartTotals = results[0];
    next();
  });
};

module.exports = {
  calculateCartTotals,
  updateCartTotals,
  getCartTotals,
};
