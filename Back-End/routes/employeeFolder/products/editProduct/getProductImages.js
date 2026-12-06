//getProductImages.js
//responsible for getting all the files of the selected product from the DB.

const express = require("express");
const router = express.Router();
const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//check the product files query results
const checkFilesResults = (res, err, results) => {
  if (err)
    return res.status(500).json({
      success: false,
      message: "Couldn't get the files",
    });

  if (results.length == 0)
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });

  return res.status(200).json({
    success: true,
    message: "Product's files found successfully",
    files: results,
  });
};

//get all the files of the selected product
router.get("/getProductImages/:product_id", (req, res) => {
  const { product_id } = req.params;
  const query = "select * from files where product_id=?";

  db.query(query, [product_id], (err, results) => {
    return checkFilesResults(res, err, results);
  });
});

module.exports = router;
