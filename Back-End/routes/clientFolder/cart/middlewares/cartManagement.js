//cartManagement.js
//responsible for managing the client's shopping cart.
//checks for an existing cart, creates a new cart and deletes empty carts.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//check if the client has an existing cart
const checkExisitingCart = (req, res, next) => {
  const query = `select order_id from orders 
    where client_email=? and status="PROCESSING" limit 1`;

  db.query(query, [req.session.user.email], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't check client's cart");

    req.cartOrderId = results.length > 0 ? results[0].order_id : null;
    next();
  });
};

//create a new cart if needed
const createCartIfNeeded = (req, res, next) => {
  if (req.cartOrderId !== null) return next();

  const shipping = 0;

  const query = `insert into orders
    (client_email, total_items, total_price, shipping, final_price, status)
    values (?,0,0,?,?,'PROCESSING')`;

  const params = [req.session.user.email, shipping, shipping];

  db.query(query, params, (err, results) => {
    if (err) return sendError(res, 500, "Couldn't create client's cart");

    req.cartOrderId = results.insertId;
    next();
  });
};

//delete the cart if there are no products left
const deleteEmptyCart = (req, res, next) => {
  if (Number(req.cartTotals.total_items) > 0) return next();

  const query = `delete from orders
    where order_id=? and client_email=? and status='PROCESSING'`;

  db.query(query, [req.cartOrderId, req.session.user.email], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't delete empty cart");

    if (results.affectedRows === 0)
      return sendError(res, 404, "Cart not found");

    req.cartOrderId = null;
    req.cartDeleted = true;
    next();
  });
};

//send a response if the empty cart was deleted
const checkIfCartDeleted = (req, res, next) => {
  if (req.cartDeleted) {
    return res.status(200).json({
      success: true,
      message: "Last product removed and empty cart deleted",
      total_items: 0,
      total_price: 0,
    });
  }

  next();
};

module.exports = {
  checkExisitingCart,
  createCartIfNeeded,
  deleteEmptyCart,
  checkIfCartDeleted,
};
