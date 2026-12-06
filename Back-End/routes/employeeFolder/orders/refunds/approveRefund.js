//approveRefund.js
//responsible for approving refunds for canceled orders.
//restores the inventory, updates client points and sends an email.

const { refundError } = require("./refundsTransaction");
const sendApprovedOrderEmail = require("../../../managerFolder/orders/approveEdit/sendApprovedOrderEmail");

//check refund query
const checkRefundQuery = `
  select client_email, final_price, points_used, points_earned
  from orders
  where order_id=? and status='CANCELED' and points_refunded=0
  for update
`;

//get refund items query
const refundItemsQuery = `
  select order_item_id, product_id, quantity,
         status, replaces_order_item_id
  from order_items
  where order_id=?
  for update
`;

//check if the order can be refunded
const checkRefund = (req, res, next) => {
  req.connection.query(
    checkRefundQuery,
    [req.params.order_id],
    (err, results) => {
      if (err) return refundError(req, res);

      if (!results.length)
        return refundError(req, res, 409, "Order is not eligible for refund");

      req.refund = results[0];
      next();
    },
  );
};

//get all items waiting for refund
const checkRefundItems = (req, res, next) => {
  req.connection.query(
    refundItemsQuery,
    [req.params.order_id],
    (err, results) => {
      if (err) return refundError(req, res);

      const pendingItems = results.filter((item) => item.status === "Inactive");

      if (!pendingItems.length)
        return refundError(req, res, 409, "No items waiting for refund");

      req.pendingRefundItems = pendingItems;
      req.pendingRefundCount = pendingItems.length;
      next();
    },
  );
};

//calculate the difference between returned and earned points
const calculatePointsDifference = (refund) => {
  return (
    Number(refund.final_price) +
    Number(refund.points_used) -
    Number(refund.points_earned)
  );
};

//prepare the refund details for the email
const createEmailSummary = (refund, pointsDifference) => {
  return {
    original_total: Number(refund.final_price),
    updated_total: 0,
    refund_points: Number(refund.final_price),
    returned_points: Number(refund.points_used),
    reversed_earned_points: Number(refund.points_earned),
    total_points_change: Number(pointsDifference.toFixed(2)),
    is_full_cancellation: true,
    client_email: refund.client_email,
  };
};

//update the client points after the refund
const refundPoints = (req, res, next) => {
  const { client_email } = req.refund;
  const pointsDifference = calculatePointsDifference(req.refund);

  const query = "update users set points=points+? where email=?";
  const values = [pointsDifference, client_email];

  req.connection.query(query, values, (err, result) => {
    if (err || result.affectedRows !== 1) return refundError(req, res);

    req.emailSummary = createEmailSummary(req.refund, pointsDifference);
    next();
  });
};

//change all inactive items to refunded
const markItemsRefunded = (req, res, next) => {
  const query = `
    update order_items
    set status='Refunded'
    where order_id=? and status='Inactive'
  `;

  req.connection.query(query, [req.params.order_id], (err, result) => {
    if (err || result.affectedRows !== req.pendingRefundCount)
      return refundError(req, res);

    next();
  });
};

//mark the canceled order as refunded
const markRefunded = (req, res, next) => {
  const query = `
    update orders
    set points_refunded=1, points_earned=0
    where order_id=? and status='CANCELED' and points_refunded=0
  `;

  req.connection.query(query, [req.params.order_id], (err, result) => {
    if (err || result.affectedRows !== 1) return refundError(req, res);

    next();
  });
};

//get the items that need to be restored to inventory
const getItemsToRestore = (items) => {
  return items.filter((item) => {
    //check if the item is not replacing another item
    if (item.replaces_order_item_id == null) return true;

    const original = items.find(
      (oldItem) => oldItem.order_item_id === item.replaces_order_item_id,
    );

    return !original;
  });
};

//return the item quantity to the inventory
const restoreItemQuantity = (req, res, item, restoreNext) => {
  const query = `
    update inventory
    set quantity=quantity+?
    where product_id=?
  `;

  const values = [item.quantity, item.product_id];

  req.connection.query(query, values, (err, result) => {
    if (err || result.affectedRows !== 1) return refundError(req, res);

    restoreNext();
  });
};

//restore the inventory items one by one
const restoreInventory = (req, res, next) => {
  const itemsToRestore = getItemsToRestore(req.pendingRefundItems);
  let index = 0;

  const restoreNext = () => {
    if (index === itemsToRestore.length) return next();

    const item = itemsToRestore[index++];
    restoreItemQuantity(req, res, item, restoreNext);
  };

  restoreNext();
};

//send the refund confirmation email
const sendRefundEmail = (req, res, next) => {
  sendApprovedOrderEmail(req.params.order_id, req.emailSummary).catch((err) => {
    console.error("Couldn't send refund email:", err);
  });

  next();
};

module.exports = {
  checkRefund,
  checkRefundItems,
  restoreInventory,
  refundPoints,
  markItemsRefunded,
  markRefunded,
  sendRefundEmail,
};
