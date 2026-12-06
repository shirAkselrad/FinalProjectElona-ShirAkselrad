//editTransaction.js
//responsible for managing the transaction when editing an order.
//handles starting, committing and rolling back the transaction.

const dbSingleton = require("../../../../dbSingleton");

//begin the edit transaction
const beginEditTransaction = (req, res, next, connection) => {
  connection.beginTransaction((err) => {
    if (err) {
      connection.release();

      return res.status(500).json({
        success: false,
        message: "Transaction error",
      });
    }

    req.connection = connection;
    next();
  });
};

//get a connection from the pool
const startEditTransaction = (req, res, next) => {
  dbSingleton.getPoolConnection((err, connection) => {
    if (err)
      return res.status(500).json({
        success: false,
        message: "Database error",
      });

    beginEditTransaction(req, res, next, connection);
  });
};

//rollback the transaction if an error occurs
const rollbackEdit = (err, req, res) => {
  console.error("Order edit error:", err);

  req.connection.rollback(() => {
    req.connection.release();

    res.status(err.status || 500).json({
      success: false,
      message: err.status ? err.message : "Couldn't save order changes",
    });
  });
};

//commit the transaction after saving the changes
const commitEdit = (req, res) => {
  req.connection.commit((err) => {
    if (err) return rollbackEdit(err, req, res);

    req.connection.release();

    res.status(200).json({
      success: true,
      message: "Order changes submitted for manager approval",
      status: req.updatedOrderStatus,
    });
  });
};

module.exports = {
  startEditTransaction,
  rollbackEdit,
  commitEdit,
};
