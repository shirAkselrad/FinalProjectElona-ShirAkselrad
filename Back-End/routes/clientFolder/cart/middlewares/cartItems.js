//cartItems.js
//responsible for managing the products in the shopping cart.
//includes adding, getting, updating and removing cart items.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message: message,
  });
};

//calculate the cart item quantity and prices
const calculateCartItemDetails = (req) => {
  const product = req.product;
  const existingItem = req.existingCartItem;
  const quantity = Number(existingItem?.quantity || 0) + req.requestedQuantity;
  const price = Number(product.price);
  const discount = Number(product.discount) || 0;
  const salePrice = Number((price * (1 - discount / 100)).toFixed(2));
  const totalPrice = Number((salePrice * quantity).toFixed(2));

  return { quantity, price, discount, salePrice, totalPrice };
};

//prepare the query for updating an existing cart item
const prepareUpdateCartItem = (req, details) => {
  const query = `update order_items
    set quantity=?, product_price=?, discount_percentage=?,
    discounted_product_price=?, total_price=?
    where order_id=? and product_id=?`;

  const params = [
    details.quantity,
    details.price,
    details.discount,
    details.salePrice,
    details.totalPrice,
    req.cartOrderId,
    req.product.product_id,
  ];

  return { query, params };
};

//prepare the query for adding a new cart item
const prepareInsertCartItem = (req, details) => {
  const query = `insert into order_items
    (order_id, product_id, product_name, quantity, product_price,
    discount_percentage, discounted_product_price, total_price)
    values (?,?,?,?,?,?,?,?)`;
  const params = [
    req.cartOrderId,
    req.product.product_id,
    req.product.name,
    details.quantity,
    details.price,
    details.discount,
    details.salePrice,
    details.totalPrice,
  ];
  return { query, params };
};

//add a new product or update an existing cart item
const addOrUpdateCartItem = (req, res, next) => {
  const details = calculateCartItemDetails(req);

  const { query, params } = req.existingCartItem
    ? prepareUpdateCartItem(req, details)
    : prepareInsertCartItem(req, details);

  db.query(query, params, (err) => {
    if (err) return sendError(res, 500, "Couldn't save cart item");
    next();
  });
};

//get all cart items and their front images
const getCartItems = (req, res, next) => {
  if (req.cartOrderId === null) {
    req.cartItems = [];
    return next();
  }
  const query = `
    select *, product_price as original_price,
    discount_percentage as discount, discounted_product_price as sale_price,
    (select path from files
     where files.product_id = order_items.product_id
     and file_number = 1 limit 1) as image
    from order_items where order_id=?
  `;
  db.query(query, [req.cartOrderId], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get cart items");
    req.cartItems = results;
    next();
  });
};

//update the product quantity and total price
const updateCartItemQuantity = (req, res, next) => {
  const quantity = req.requestedQuantity;
  const totalPrice = Number(
    (Number(req.cartItem.discounted_product_price) * quantity).toFixed(2),
  );
  const query = `update order_items set quantity=?, total_price=?
    where order_id=? and product_id=?`;

  db.query(
    query,
    [quantity, totalPrice, req.cartOrderId, req.product.product_id],
    (err) => {
      if (err) return sendError(res, 500, "Couldn't update product quantity");
      next();
    },
  );
};

//remove a product from the cart
const removeCartItem = (req, res, next) => {
  const { product_id } = req.body;
  if (req.cartOrderId === null) return sendError(res, 404, "Cart not found");

  const query = "delete from order_items where order_id=? and product_id=?";

  db.query(query, [req.cartOrderId, product_id], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't remove product from cart");

    if (results.affectedRows === 0)
      return sendError(res, 404, "Product not found in cart");

    next();
  });
};

module.exports = {
  addOrUpdateCartItem,
  getCartItems,
  updateCartItemQuantity,
  removeCartItem,
};
