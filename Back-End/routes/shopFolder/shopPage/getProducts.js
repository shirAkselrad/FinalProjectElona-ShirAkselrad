//getProducts.js
//responsible for getting active products from the DB.
//supports product filters, search and sorting by price.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../dbSingleton");
const db = dbSingleton.getConnection();

//add category, type and search filters
function addProductFilters(query, values, filters) {
  const { category_id, type_id, search } = filters;

  if (category_id) {
    query += ` and category=(select name from categories where category_id=?)`;
    values.push(category_id);
  }
  if (search?.trim()) {
    query += " and name like ?";
    values.push(`%${search.trim()}%`);
  }
  if (type_id) {
    query += ` and type=(select name from category_types where type_id=?)`;
    values.push(type_id);
  }

  return query;
}

//add minimum and maximum price filters
function addPriceFilters(query, values, minPrice, maxPrice) {
  if (minPrice) {
    query += ` and price*(1-discount/100)>=?`;
    values.push(minPrice);
  }

  if (maxPrice) {
    query += ` and price*(1-discount/100)<=?`;
    values.push(maxPrice);
  }

  return query;
}

//add the selected colors filter
function addColorFilters(query, values, colors) {
  if (!colors) return query;

  const selectedColors = colors.split(",");
  query += " and (";

  selectedColors.forEach((color, index) => {
    if (index > 0) query += " or ";
    query += "find_in_set(?, REPLACE(colors, ', ', ',')) > 0";
    values.push(color);
  });

  query += ")";

  return query;
}

//sort products by price after discount
function addProductSorting(query, sort) {
  if (sort === "price_asc") query += ` order by price*(1-discount/100) asc`;
  else if (sort === "price_desc")
    query += ` order by price*(1-discount/100) desc`;

  return query;
}

//add all the selected filters and sorting
function applyProductFilters(query, values, filters) {
  const { minPrice, maxPrice, colors, sort } = filters;

  query = addProductFilters(query, values, filters);
  query = addPriceFilters(query, values, minPrice, maxPrice);
  query = addColorFilters(query, values, colors);
  query = addProductSorting(query, sort);

  return query;
}

//check the products query results
function checkProductsResults(res, err, results) {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't get products",
    });

  return res.status(200).json({
    success: true,
    products: results,
  });
}

//get active products according to the selected filters
const getProducts = (req, res) => {
  const values = [];

  let query = `
    select * from inventory
    where status='Active'
    and category in(select name from categories where status='Active')
    and type in(select name from category_types where status='Active')
  `;

  query = applyProductFilters(query, values, req.query);

  db.query(query, values, (err, results) => {
    return checkProductsResults(res, err, results);
  });
};

router.get("/getProducts", getProducts);

module.exports = router;
