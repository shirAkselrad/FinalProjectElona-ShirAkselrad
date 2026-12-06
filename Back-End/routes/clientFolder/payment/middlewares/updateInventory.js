//updateInventory.js
//responsible for updating the inventory after a successful payment.
//updates product quantities and statuses when needed.

//get all the order items
const getOrderItems = (req, res, next) => {
  const query = `
    select product_id, quantity
    from order_items
    where order_id=?
  `;

  req.paymentDb.query(query, [req.orderId], (err, results) => {
    if (err) return next(err);
    if (results.length == 0) return next(new Error("Order items not found"));
    req.orderItems = results;
    next();
  });
};

//update the status of products that do not require restock
const updateProductsStatus = (req, res, next) => {
  const query = `
    update inventory
    set status='Not Active'
    where restock_required=0 and quantity=0
      and product_id in (
        select product_id from order_items where order_id=?
      )
  `;

  req.paymentDb.query(query, [req.orderId], (err) => {
    if (err) return next(err);
    next();
  });
};

//update each product quantity
const updateNextProduct = (req, next, index) => {
  if (index === req.orderItems.length) return next();

  const product = req.orderItems[index];
  const query = `
    update inventory set quantity=quantity-?
    where product_id=? and quantity>=?
  `;
  const values = [product.quantity, product.product_id, product.quantity];

  req.paymentDb.query(query, values, (err, result) => {
    if (err) return next(err);
    if (result.affectedRows !== 1)
      return next(new Error("Couldn't update inventory"));

    updateNextProduct(req, next, index + 1);
  });
};

//start updating the inventory after payment
const updateInventory = (req, res, next) => {
  updateNextProduct(req, next, 0);
};

module.exports = {
  getOrderItems,
  updateInventory,
  updateProductsStatus,
};
