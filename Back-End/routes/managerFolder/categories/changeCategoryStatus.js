//changeCategoryStatus.js
//responsible for changing the status of a category and all its types.
//uses a transaction to save all the changes together.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//rollback the transaction if an error occurs
const rollbackTransaction = (req, res, status, message) => {
  return req.db.rollback(() => {
    req.db.release();
    return sendError(res, status, message);
  });
};

//begin the transaction
const beginTransaction = (req, res, next) => {
  req.db.beginTransaction((err) => {
    if (err) {
      req.db.release();
      return sendError(res, 500, "Couldn't start transaction");
    }

    next();
  });
};

//get a connection from the pool
const startTransaction = (req, res, next) => {
  dbSingleton.getPoolConnection((err, connection) => {
    if (err) return sendError(res, 500, "Couldn't get database connection");

    req.db = connection;
    beginTransaction(req, res, next);
  });
};

//commit the transaction
const commitTransaction = (req, res) => {
  req.db.commit((err) => {
    if (err)
      return rollbackTransaction(
        req,
        res,
        500,
        "Couldn't save category status",
      );

    req.db.release();

    return res.status(200).json({
      success: true,
      message: "Category and its types status updated successfully",
    });
  });
};

//check the category update results
const checkUpdateResults = (req, res, next, err, results) => {
  if (err)
    return rollbackTransaction(
      req,
      res,
      500,
      "Couldn't update category status",
    );

  if (results.affectedRows === 0)
    return rollbackTransaction(req, res, 404, "Category not found");

  next();
};

//change the category status
const changeCategoryStatus = (req, res, next) => {
  const { category_id, status } = req.body;

  if (!["Active", "Not Active"].includes(status))
    return rollbackTransaction(req, res, 400, "Invalid status");

  const query = "update categories set status=? where category_id=?";

  req.db.query(query, [status, category_id], (err, results) => {
    return checkUpdateResults(req, res, next, err, results);
  });
};

//change all category types to the same status as the category
const changeAllCategoryTypesStatus = (req, res, next) => {
  const { category_id, status } = req.body;
  const query = "update category_types set status=? where category_id=?";

  req.db.query(query, [status, category_id], (err) => {
    if (err)
      return rollbackTransaction(
        req,
        res,
        500,
        "Couldn't update category types status",
      );

    next();
  });
};

//change category status route
router.put(
  "/changeCategoryStatus",
  startTransaction,
  changeCategoryStatus,
  changeAllCategoryTypesStatus,
  commitTransaction,
);

module.exports = router;
