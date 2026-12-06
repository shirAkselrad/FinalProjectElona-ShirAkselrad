//paymentTransaction.js
//responsible for managing the payment transaction.
//includes starting, committing and rolling back the transaction.

const dbSingleton = require("../../../../dbSingleton");

//start the payment transaction
const beginPaymentTransaction = (req, res, next) => {
  dbSingleton.getPoolConnection((err, connection) => {
    if (err) return next(err);

    connection.beginTransaction((err) => {
      if (err) {
        connection.release();
        return next(err);
      }

      req.paymentDb = connection;
      next();
    });
  });
};

//commit the payment transaction
const commitPaymentTransaction = (req, res, next) => {
  req.paymentDb.commit((err) => {
    if (err) return next(err);

    req.paymentDb.release();
    req.paymentCommitted = true;
    req.paymentDb = null;
    next();
  });
};

//roll back the payment transaction on error
const rollbackPaymentTransaction = (err, req, res, next) => {
  if (!req.paymentDb) return next(err);

  req.paymentDb.rollback(() => {
    req.paymentDb.release();
    req.paymentDb = null;
    next(err);
  });
};

module.exports = {
  beginPaymentTransaction,
  commitPaymentTransaction,
  rollbackPaymentTransaction,
};
