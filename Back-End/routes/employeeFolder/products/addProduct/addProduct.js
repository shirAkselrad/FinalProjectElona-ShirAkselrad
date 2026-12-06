//addProduct.js
//responsible for connecting the middlewares for adding a new product.
//includes checking product details, uploading files and saving data in the DB.

const express = require("express");
const router = express.Router();

const {
  parseProductData,
  checkProductId,
  getProductTypeSettings,
} = require("./productDetails");

const { upload, matchFilesWithData } = require("./productImages");
const { createProduct, addFiles } = require("./saveProduct");

//data received from the FE:
//product - JSON string with the product details
//images - JSON string with file_name and file_number
//uploading-files - the actual files

//create a new product
router.post(
  "/createProduct",
  upload.array("uploading-files"),
  parseProductData, //convert the strings back to JSON
  checkProductId, //check if the product already exists
  getProductTypeSettings, //get the product sales settings
  matchFilesWithData, //match the files with their details
  createProduct, //save the product details in the DB
  addFiles, //save the product files details in the DB
);

module.exports = router;
