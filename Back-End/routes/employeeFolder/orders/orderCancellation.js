//orderCancellation.js
//responsible for handling order cancellation and updating order items.
//also handles the cancellation transaction and errors.

const dbSingleton = require("../../../dbSingleton");

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//handle cancellation errors
const cancelError = (
  req,
  res,
  status = 500,
  message = "Couldn't cancel order",
) => {
  if (!req.cancellationDb) return sendError(res, status, message);

  req.cancellationDb.rollback(() => {
    req.cancellationDb.release();
    req.cancellationDb = null;

    return sendError(res, status, message);
  });
};

//begin the cancellation transaction
const beginCancellation = (req, res, next, connection) => {
  connection.beginTransaction((err) => {
    if (err) {
      connection.release();

      return sendError(res, 500, "Couldn't start cancellation");
    }

    req.cancellationDb = connection;
    next();
  });
};

//get a connection for the cancellation transaction
const startCancellation = (req, res, next) => {
  if (req.body.status !== "CANCELED") return next();

  dbSingleton.getPoolConnection((err, connection) => {
    if (err) return sendError(res, 500, "Couldn't get database connection");

    beginCancellation(req, res, next, connection);
  });
};

//get order items before cancellation
const getCancellationItems = (req, res, next) => {
  if (req.body.status !== "CANCELED") return next();

  const query = `
    select order_item_id, status, replaces_order_item_id
    from order_items
    where order_id=?
    for update
  `;

  req.cancellationDb.query(query, [req.params.order_id], (err, results) => {
    if (err) return cancelError(req, res);

    req.orderItems = results;
    next();
  });
};

//get the IDs of pending replacement items
const getReplacementIds = (orderItems) => {
  const pendingIds = orderItems
    .filter((item) => item.status === "Inactive")
    .map((item) => item.order_item_id);

  const replacements = orderItems.filter(
    (item) =>
      item.status === "Active" &&
      pendingIds.includes(item.replaces_order_item_id),
  );

  return replacements.map((item) => item.order_item_id);
};

//query for deleting pending replacement items
const deleteReplacementQuery = `
  delete from order_items
  where order_id=?
    and status='Active'
    and order_item_id in (?)
`;

//delete pending replacement items
const deletePendingReplacement = (req, res, next) => {
  if (req.body.status !== "CANCELED") return next();

  const replacementsIds = getReplacementIds(req.orderItems);

  if (!replacementsIds.length) return next();

  req.cancellationDb.query(
    deleteReplacementQuery,
    [req.params.order_id, replacementsIds],
    (err, result) => {
      if (err || result.affectedRows !== replacementsIds.length)
        return cancelError(req, res);

      next();
    },
  );
};

//change active order items to inactive
const markItemsInactive = (req, res, next) => {
  if (req.body.status !== "CANCELED") return next();

  const query = `
    update order_items
    set status='Inactive'
    where order_id=? and status='Active'
  `;

  req.cancellationDb.query(query, [req.params.order_id], (err) => {
    if (err) return cancelError(req, res);

    next();
  });
};

//commit the cancellation transaction
const completeCancellation = (req, res, next) => {
  if (!req.cancellationDb) return next();

  req.cancellationDb.commit((err) => {
    if (err) return cancelError(req, res);

    req.cancellationDb.release();
    req.cancellationDb = null;

    next();
  });
};

module.exports = {
  cancelError,
  startCancellation,
  getCancellationItems,
  deletePendingReplacement,
  markItemsInactive,
  completeCancellation,
};
