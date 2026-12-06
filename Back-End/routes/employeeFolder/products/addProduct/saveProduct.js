//saveProduct.js
//responsible for saving a new product and its files in the DB.
//also sets the minimum sales and sales check date of the product.

const dbSingleton = require("../../../../dbSingleton");
const db = dbSingleton.getConnection();

//query for adding a new product
const createProductQuery = `
  insert into inventory
  (product_id, name, category, type, colors, country_origin,
   description, price, cost_price, discount, quantity, min_stock,
   status, creation_date, restock_required, sales_check_date, min_sales)
  values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Active', now(),
          ?, date_add(curdate(), interval ? day), ?)
`;

//get the new product details
const getProductValues = (product) => {
  return [
    product.product_id,
    product.name,
    product.category,
    product.type,
    product.colors.join(", "),
    product.country_origin,
    product.description,
    product.price,
    product.cost_price,
    product.discount,
    product.quantity,
    product.restock_required ? product.min_stock : null,
    product.restock_required,
  ];
};

//get the product sales settings
const getProductSalesValues = (req) => {
  const { min_sales, sales_check_days } = req.productTypeSettings;
  const quantity = Number(req.body.product.quantity);
  const productMinSales = Math.min(min_sales, quantity);

  return [sales_check_days, productMinSales];
};

//add the new product to the DB
const createProduct = (req, res, next) => {
  const values = [
    ...getProductValues(req.body.product),
    ...getProductSalesValues(req),
  ];

  db.query(createProductQuery, values, (err, results) => {
    if (err) {
      console.error("Error creating new product:", err);
      return res.status(500).json({
        success: false,
        message: "Error creating new product",
      });
    }

    next();
  });
};

//get the product files details
const getFilesValues = (req) => {
  const { product_id } = req.body.product;

  return req.filesAndData.map((item) => {
    return [
      item.file_name,
      product_id,
      item.file_number,
      `/src/assets/productsFiles/${item.file.filename}`,
    ];
  });
};

//check the files query results
const checkFilesResults = (res, err) => {
  if (err) {
    console.error("Error while trying to create a new product, error: ", err);

    return res.status(500).json({
      success: false,
      message: "Couldn't upload product's files, error: ",
      err,
    });
  }

  return res.status(201).json({
    success: true,
    message: "Product added successfully",
  });
};

//add the product files to the DB
const addFiles = (req, res, next) => {
  const values = getFilesValues(req);
  const query =
    "insert into files (file_name, product_id, file_number,path) values ?";

  db.query(query, [values], (err, results) => {
    return checkFilesResults(res, err);
  });
};

module.exports = { createProduct, addFiles };
