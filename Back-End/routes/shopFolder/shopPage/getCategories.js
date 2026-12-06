//getCategories.js
//responsible for getting active categories and category types from the DB.
//matches each category type with its main category.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//handle errors
function sendError(res, message) {
  return res.status(500).json({
    success: false,
    message,
  });
}

//get active categories
const getCategories = (req, res, next) => {
  const query = `
    select category_id, name, status
    from categories
    where status='Active'
    and name in(select category from inventory where status='Active')
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, "Couldn't get categories");

    req.categories = results;
    next();
  });
};

//get active category types
const getCategoryTypes = (req, res, next) => {
  const query = `
    select type_id, category_id, name, status
    from category_types
    where status='Active'
    and name in(select type from inventory where status='Active')
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, "Couldn't get category types");

    req.categoryTypes = results;
    next();
  });
};

//match each category with its category types
function matchCategoryTypes(categories, categoryTypes) {
  return categories.map((category) => ({
    ...category,
    types: categoryTypes.filter(
      (type) => type.category_id === category.category_id,
    ),
  }));
}

//send the categories and their types to the FE
function sendCategories(req, res) {
  const categories = matchCategoryTypes(req.categories, req.categoryTypes);

  return res.status(200).json({
    success: true,
    categories,
  });
}

router.get("/getCategories", getCategories, getCategoryTypes, sendCategories);

module.exports = router;
