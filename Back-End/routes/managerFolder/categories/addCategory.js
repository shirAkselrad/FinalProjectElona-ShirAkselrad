//addCategory.js
//responsible for adding a new category and its types to the DB.
//checks if the category already exists and uses a transaction.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//rollback the transaction if an error occurs
const rollbackCategory = (res, message) => {
  return db.rollback(() => {
    return sendError(res, 500, message);
  });
};

//check if the category already exists
const checkCategoryExists = (req, res, next) => {
  const { name } = req.body;
  const query = `select category_id from categories
    where lower(trim(name))=lower(trim(?))`;

  db.query(query, [name], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't check category");

    if (results.length > 0)
      return sendError(res, 409, "Category already exists");

    next();
  });
};

//start the transaction
const startTransaction = (req, res, next) => {
  db.beginTransaction((err) => {
    if (err) return sendError(res, 500, "Couldn't start transaction");

    next();
  });
};

//add the new category to the DB
const addCategory = (req, res, next) => {
  const { name } = req.body;
  const query = "insert into categories (name) values(?)";

  db.query(query, [name], (err, results) => {
    if (err) return rollbackCategory(res, "Couldn't add category");

    req.categoryId = results.insertId;
    next();
  });
};

//get the category types details
const getCategoryTypesValues = (req) => {
  return req.body.types.map((type) => [
    req.categoryId,
    type.name,
    type.min_sales,
    type.sales_check_days,
  ]);
};

//add the category types to the DB
const addCategoryTypes = (req, res, next) => {
  const { types } = req.body;

  if (!types?.length) return next();

  const values = getCategoryTypesValues(req);
  const query = `insert into category_types
    (category_id, name, min_sales, sales_check_days) values ?`;

  db.query(query, [values], (err) => {
    if (err) return rollbackCategory(res, "Couldn't add category's types");

    next();
  });
};

//commit the transaction after adding the category and its types
const commitTransaction = (req, res) => {
  db.commit((err) => {
    if (err) return rollbackCategory(res, "Couldn't save category");

    return res.status(201).json({
      success: true,
      message: "Category and its types added successfully",
    });
  });
};

//add category route
router.post(
  "/addCategory",
  checkCategoryExists,
  startTransaction,
  addCategory,
  addCategoryTypes,
  commitTransaction,
);

module.exports = router;
