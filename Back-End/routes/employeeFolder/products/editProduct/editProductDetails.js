//editProductDetails.js
//responsible for updating the product details in the DB.
//also updates the product status if needed.

const { editError } = require("./editTransaction");

//query for updating product details
const updateProductQuery = `
  update inventory set
  name=?, category=?, type=?, colors=?, country_origin=?,
  description=?, price=?, cost_price=?, discount=?,
  quantity=?, min_stock=?, restock_required=?,
  sales_check_date=?, min_sales=?
  where product_id=?
`;

//get the product details for the update
const getProductValues = (product, product_id) => {
  return [
    product.name,
    product.category,
    product.type,
    product.colors.join(","),
    product.country_origin,
    product.description,
    product.price,
    product.cost_price,
    product.discount,
    product.quantity,
    product.min_stock,
    product.restock_required,
    product.sales_check_date,
    product.min_sales,
    product_id,
  ];
};

//update the product details in the DB
const updateProductDetails = (req, res, next) => {
  const { product_id } = req.params;
  const values = getProductValues(req.body.product, product_id);

  req.dbConnection.query(updateProductQuery, values, (err, results) => {
    if (err) return editError(req, res, 500, "Couldn't update product");

    if (results.affectedRows === 0)
      return editError(req, res, 404, "Product not found");

    next();
  });
};

//update the product status if needed
const updateProductStatus = (req, res, next) => {
  const { product_id } = req.params;
  const { quantity, restock_required } = req.body.product;

  if (Number(quantity) !== 0 || Number(restock_required) !== 0) return next();

  const query = "update inventory set status='Not Active' where product_id=?";

  req.dbConnection.query(query, [product_id], (err) => {
    if (err) return editError(req, res, 500, "Couldn't update product status");

    next();
  });
};

module.exports = { updateProductDetails, updateProductStatus };
