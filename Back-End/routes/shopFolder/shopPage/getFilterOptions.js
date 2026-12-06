//getFilterOptions.js
//responsible for getting the available shop filter options.
//returns the price range after discounts and colors without duplicates.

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

//get the price range after discounts
const getPriceRange = (req, res, next) => {
  const query = `
    select min(price*(1-discount/100)) as minPrice,
           max(price*(1-discount/100)) as maxPrice
    from inventory
    where status='Active'
    and category in(select name from categories where status='Active')
    and type in(select name from category_types where status='Active')
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, "Couldn't get price range");

    req.priceRange = results[0];
    next();
  });
};

//get colors without duplicates
function collectColors(products) {
  const colors = [];

  products.forEach((product) => {
    if (product.colors) {
      product.colors.split(",").forEach((color) => {
        const colorName = color.trim();

        if (colorName && !colors.includes(colorName)) colors.push(colorName);
      });
    }
  });

  return colors.sort();
}

//get the available product colors
const getAvailableColors = (req, res, next) => {
  const query = `
    select colors from inventory
    where status='Active'
    and category in(select name from categories where status='Active')
    and type in(select name from category_types where status='Active')
  `;

  db.query(query, (err, results) => {
    if (err) return sendError(res, "Couldn't get available colors");

    req.availableColors = collectColors(results);
    next();
  });
};

//send the available filter options to the FE
function sendFilterOptions(req, res) {
  return res.status(200).json({
    success: true,
    minPrice: req.priceRange.minPrice ?? 0,
    maxPrice: req.priceRange.maxPrice ?? 0,
    colors: req.availableColors,
  });
}

router.get(
  "/getFilterOptions",
  getPriceRange,
  getAvailableColors,
  sendFilterOptions,
);

module.exports = router;
