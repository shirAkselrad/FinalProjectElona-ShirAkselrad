//approveOrderItems.js
//responsible for restoring removed quantities to the inventory.
//changes the status of the old order items to Refunded.

const {
  rollbackEdit,
} = require("../../../employeeFolder/orders/editOrder/editTransaction");

const inventoryQuery = `
  update inventory
  set quantity=quantity+?
  where product_id=?
`;

const updateItemQuery = `
  update order_items
  set status='Refunded'
  where order_item_id=? and order_id=? and status='Inactive'
`;

//calculate the quantity that should be returned to the inventory
const getQuantityToRestore = (oldItem, activeItems) => {
  const newItem = activeItems.find(
    (item) =>
      Number(item.replaces_order_item_id) === Number(oldItem.order_item_id),
  );

  return Number(oldItem.quantity) - Number(newItem?.quantity || 0);
};

//handle an invalid quantity difference
const rollbackInvalidQuantity = (req, res) => {
  const error = new Error("Invalid quantity difference");
  error.status = 400;
  return rollbackEdit(error, req, res);
};

//change the old order item status to Refunded
const markItemRefunded = (req, res, oldItem, approveNext) => {
  req.connection.query(
    updateItemQuery,
    [oldItem.order_item_id, req.params.order_id],
    (err, result) => {
      if (err) return rollbackEdit(err, req, res);

      if (result.affectedRows !== 1)
        return rollbackEdit(new Error("Couldn't approve item"), req, res);

      approveNext();
    },
  );
};

//return the removed quantity to the inventory
const restoreInventory = (req, res, oldItem, quantity, approveNext) => {
  req.connection.query(
    inventoryQuery,
    [quantity, oldItem.product_id],
    (err, result) => {
      if (err) return rollbackEdit(err, req, res);

      if (result.affectedRows !== 1)
        return rollbackEdit(new Error("Couldn't restore inventory"), req, res);

      markItemRefunded(req, res, oldItem, approveNext);
    },
  );
};

//approve each pending order item
const approveEdit = (req, res, next) => {
  let index = 0;

  const approveNext = () => {
    if (index === req.pendingItems.length) return next();

    const oldItem = req.pendingItems[index++];
    const quantity = getQuantityToRestore(oldItem, req.activeItems);

    if (quantity <= 0) return rollbackInvalidQuantity(req, res);

    restoreInventory(req, res, oldItem, quantity, approveNext);
  };

  approveNext();
};

module.exports = approveEdit;
