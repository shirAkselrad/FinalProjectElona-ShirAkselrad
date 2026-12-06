//editProduct.js
//responsible for connecting the middlewares for editing a product.
//includes updating product details, status and images using a transaction.

const express = require("express");
const router = express.Router();

const {
  updateProductDetails,
  updateProductStatus,
} = require("./editProductDetails");

const {
  upload,
  prepareEditedProduct,
  replaceProductImages,
} = require("./editProductImages");

const {
  beginEditTransaction,
  commitEditTransaction,
} = require("./editTransaction");

const getProductImages = require("./getProductImages");

//get the existing product images
router.use("/", getProductImages);

//update the selected product
router.put(
  "/editedProduct/:product_id",
  upload.array("uploading-files"),
  prepareEditedProduct, //prepare existing and new product images
  beginEditTransaction, //start the transaction
  updateProductDetails, //update the product details in the DB
  updateProductStatus, //update the product status if needed
  replaceProductImages, //replace the old images with the updated ones
  commitEditTransaction, //commit the transaction
);

module.exports = router;
