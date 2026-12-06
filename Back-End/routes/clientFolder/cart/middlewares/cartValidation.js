//cartValidation.js
//responsible for validating products and quantities in the shopping cart.
//checks product availability, stock and existing cart items.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//return an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//check if the requested quantity is valid
const isValidQuantity = (quantity) => {
  return Number.isInteger(quantity) && quantity >= 1;
};

//check the product availability and stock
const validateProduct = (product, quantity) => {
  if (!product) return { status: 404, message: "Product not found" };

  if (product.status !== "Active")
    return { status: 400, message: "Product is not available" };

  if (quantity > product.quantity)
    return { status: 400, message: "Not enough products in stock" };

  return null;
};

//check the requested product and quantity
const checkProduct = (req, res, next) => {
  const { product_id } = req.body;
  const quantity = Number(req.body.quantity);
  if (!isValidQuantity(quantity))
    return sendError(res, 400, "Invalid quantity");

  const query = "select * from inventory where product_id=?";
  db.query(query, [product_id], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't check product");
    const product = results[0];
    const validationError = validateProduct(product, quantity);
    if (validationError)
      return sendError(res, validationError.status, validationError.message);
    req.product = product;
    req.requestedQuantity = quantity;
    next();
  });
};

//check if the product already exists in the cart
const checkExistingCartItem = (req, res, next) => {
  const query = `
    select product_id, quantity
    from order_items
    where order_id=? and product_id=?
    limit 1
  `;
  db.query(query, [req.cartOrderId, req.product.product_id], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't check cart item");
    req.existingCartItem = results[0] || null;
    const quantityInCart = Number(req.existingCartItem?.quantity || 0);
    if (quantityInCart + req.requestedQuantity > Number(req.product.quantity))
      return sendError(res, 400, "Not enough products in stock");
    next();
  });
};

//check if the product to update exists in the cart
const checkCartItemForUpdate = (req, res, next) => {
  if (req.cartOrderId === null) return sendError(res, 409, "Cart not found");

  const query = `
    select product_id, discounted_product_price
    from order_items
    where order_id=? and product_id=? limit 1
  `;
  db.query(query, [req.cartOrderId, req.product.product_id], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't check cart item");
    if (results.length === 0)
      return sendError(res, 404, "Product not found in the cart");
    req.cartItem = results[0];
    next();
  });
};

module.exports = {
  checkProduct,
  checkExistingCartItem,
  checkCartItemForUpdate,
};
