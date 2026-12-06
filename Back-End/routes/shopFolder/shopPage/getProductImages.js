//getProductImages.js
//responsible for getting product images from the DB.
//returns front images of active products and all images of a selected product.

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

//send the product images to the FE
function sendImages(res, images) {
  return res.status(200).json({
    success: true,
    imgs: images,
  });
}

//check the front images query results
function checkFrontImages(res, err, results) {
  if (err) {
    console.error("Couldn't get product's front img, error: ", err);
    return sendError(res, "Couldn't get products front images");
  }

  console.log("products front images were sent successfully to front-end");
  return sendImages(res, results);
}

//get front images of active products
const getFrontImgs = (req, res) => {
  const query = `
    select *
    from files
    where file_number = 1
    and product_id in (
      select product_id
      from inventory
      where status = 'Active'
    )
  `;

  db.query(query, (err, results) => {
    return checkFrontImages(res, err, results);
  });
};

//get all images of the selected product
const getProductImgs = (req, res) => {
  const product_id = req.params.product_id;

  const query = "select * from files where product_id=? order by file_number";

  db.query(query, [product_id], (err, results) => {
    if (err) return sendError(res, "Couldn't get product's images");

    return sendImages(res, results);
  });
};

router.get("/getFrontImgs", getFrontImgs);
router.get("/getProductImgs/:product_id", getProductImgs);

module.exports = router;
