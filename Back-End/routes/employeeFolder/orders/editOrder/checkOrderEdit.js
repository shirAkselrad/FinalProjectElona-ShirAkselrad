//checkOrderEdit.js
//responsible for checking if an order can be edited.
//checks the edited products and gets their original details from the DB.

const { rollbackEdit } = require("./editTransaction");

//rollback the transaction with an error message
const rollbackInvalidEdit = (req, res, message) => {
  const error = new Error(message);
  error.status = 400;
  return rollbackEdit(error, req, res);
};

//check if the order can be edited
const checkOrderEditable = (req, res, next) => {
  const query = "select status from orders where order_id=? for update";

  req.connection.query(query, [req.params.order_id], (err, results) => {
    if (err) return rollbackEdit(err, req, res);

    if (!results.length || results[0].status !== "PAID")
      return rollbackInvalidEdit(req, res, "Order cannot be edited");

    next();
  });
};

//check if there are products to edit
const checkEditedProducts = (req, res, next) => {
  const products = req.body?.products;

  if (!Array.isArray(products) || !products.length)
    return res.status(400).json({
      success: false,
      message: "No products to edit",
    });

  next();
};

//check if the order already has pending changes
const checkPendingEdit = (req, res, next) => {
  const query = `select order_item_id from order_items
    where order_id=? and status='Inactive'`;

  req.connection.query(query, [req.params.order_id], (err, results) => {
    if (err) return rollbackEdit(err, req, res);

    if (results.length > 0)
      return rollbackInvalidEdit(req, res, "Order already has pending changes");

    next();
  });
};

//find the original order item
const findOriginalItem = (results, product) => {
  return results.find(
    (item) => Number(item.order_item_id) === Number(product?.order_item_id),
  );
};

//check if the quantity change is valid
const checkQuantityChange = (original, product, originals) => {
  return (
    original &&
    Number.isInteger(product.quantity) &&
    product.quantity >= 0 &&
    product.quantity < Number(original.quantity) &&
    !originals.some((item) => item.order_item_id === original.order_item_id)
  );
};

//prepare the original items with their new quantities
const prepareOriginalItems = (products, results) => {
  const originals = [];

  for (const product of products) {
    const original = findOriginalItem(results, product);

    if (!checkQuantityChange(original, product, originals)) return null;

    originals.push({
      ...original,
      newQuantity: product.quantity,
    });
  }

  return originals;
};

//get the original order items from the DB
const getOriginalItems = (req, res, next) => {
  const query = `select * from order_items
    where order_id=? and status='Active'`;

  req.connection.query(query, [req.params.order_id], (err, results) => {
    if (err) return rollbackEdit(err, req, res);

    const originals = prepareOriginalItems(req.body.products, results);

    if (!originals)
      return rollbackInvalidEdit(req, res, "Invalid quantity change");

    req.originalItems = originals;
    next();
  });
};

module.exports = {
  checkOrderEditable,
  checkEditedProducts,
  checkPendingEdit,
  getOriginalItems,
};
