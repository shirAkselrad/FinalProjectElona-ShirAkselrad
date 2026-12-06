//saveEditedItems.js
//responsible for saving the edited order items in the DB.
//cancels the order if there are no active items left.

const { rollbackEdit } = require("./editTransaction");

//query for changing the original item status
const updateItemQuery = `
  update order_items
  set status='Inactive'
  where order_item_id=? and order_id=? and status='Active'
`;

//query for adding a replacement item
const insertItemQuery = `
  insert into order_items
  (order_id, product_id, product_name, quantity,
   discounted_product_price, total_price,
   discount_percentage, product_price,
   status, replaces_order_item_id)
  values (?, ?, ?, ?, ?, ?, ?, ?, 'Active', ?)
`;

//calculate the new item total
const calculateNewTotal = (item) => {
  return Number(
    (Number(item.discounted_product_price) * item.newQuantity).toFixed(2),
  );
};

//get the replacement item details
const getReplacementValues = (req, item) => {
  return [
    req.params.order_id,
    item.product_id,
    item.product_name,
    item.newQuantity,
    item.discounted_product_price,
    calculateNewTotal(item),
    item.discount_percentage,
    item.product_price,
    item.order_item_id,
  ];
};

//insert the replacement item
const insertReplacementItem = (req, res, item, saveNext) => {
  const values = getReplacementValues(req, item);

  req.connection.query(insertItemQuery, values, (err) => {
    if (err) return rollbackEdit(err, req, res);

    saveNext();
  });
};

//check the original item update results
const checkItemUpdate = (req, res, item, result, saveNext) => {
  if (result.affectedRows !== 1)
    return rollbackEdit(new Error("Couldn't update original item"), req, res);

  if (item.newQuantity === 0) return saveNext();

  insertReplacementItem(req, res, item, saveNext);
};

//change the original item status to inactive
const updateOriginalItem = (req, res, item, saveNext) => {
  const values = [item.order_item_id, req.params.order_id];

  req.connection.query(updateItemQuery, values, (err, result) => {
    if (err) return rollbackEdit(err, req, res);

    checkItemUpdate(req, res, item, result, saveNext);
  });
};

//save the edited order items one by one
const saveEditedItems = (req, res, next) => {
  const items = req.originalItems;
  let index = 0;

  const saveNext = () => {
    if (index === items.length) return next();

    const item = items[index++];
    updateOriginalItem(req, res, item, saveNext);
  };

  saveNext();
};

//change the order status to canceled
const updateCanceledOrder = (req, res, next) => {
  const query = `update orders set status='CANCELED'
    where order_id=? and status='PAID'`;

  req.connection.query(query, [req.params.order_id], (err, result) => {
    if (err) return rollbackEdit(err, req, res);

    if (result.affectedRows !== 1)
      return rollbackEdit(new Error("Couldn't cancel empty order"), req, res);

    req.updatedOrderStatus = "CANCELED";
    next();
  });
};

//cancel the order if there are no active items left
const cancelEmptyOrder = (req, res, next) => {
  const query = `select count(*) as activeItems from order_items
    where order_id=? and status='Active'`;

  req.connection.query(query, [req.params.order_id], (err, results) => {
    if (err) return rollbackEdit(err, req, res);

    if (results[0].activeItems > 0) {
      req.updatedOrderStatus = "PAID";
      return next();
    }

    updateCanceledOrder(req, res, next);
  });
};

module.exports = {
  saveEditedItems,
  cancelEmptyOrder,
};
