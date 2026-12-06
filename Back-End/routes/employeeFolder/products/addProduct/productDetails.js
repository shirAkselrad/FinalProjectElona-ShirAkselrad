//productDetails.js
//responsible for checking the new product details.
//also gets the sales settings of the selected category type.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//send an error response
const sendError = (res, status, message) => {
  return res.status(status).json({
    success: false,
    message,
  });
};

//convert the strings back to JSON
const parseProductData = (req, res, next) => {
  try {
    req.body.product = JSON.parse(req.body.product);
    req.body.images = JSON.parse(req.body.images);
    next();
  } catch (err) {
    return sendError(res, 400, "Invalid product's data");
  }
};

//check if the product id already exists
const checkProductId = (req, res, next) => {
  const newProductId = req.body.product.product_id;
  const query = "select product_id from inventory where product_id=?";

  db.query(query, [newProductId], (err, results) => {
    if (err) {
      console.error("Couldn't get all products ids, error: ", err);
      return sendError(res, 500, "Couldn't check product's id");
    }

    if (results.length > 0)
      return sendError(
        res,
        409,
        "Couldn't add a new product, product id already exists",
      );

    next();
  });
};

//get the sales settings of the selected category type
const getProductTypeSettings = (req, res, next) => {
  const { category, type } = req.body.product;
  const query = `select min_sales, sales_check_days
    from category_types where name=? and category_id=
    (select category_id from categories where name=?)`;

  db.query(query, [type, category], (err, results) => {
    if (err) return sendError(res, 500, "Couldn't get product type settings");

    if (results.length === 0)
      return sendError(res, 400, "Product type not found");

    req.productTypeSettings = results[0];
    next();
  });
};

module.exports = {
  parseProductData,
  checkProductId,
  getProductTypeSettings,
};
