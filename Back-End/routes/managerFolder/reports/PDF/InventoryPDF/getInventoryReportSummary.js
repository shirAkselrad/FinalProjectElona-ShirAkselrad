//getInventoryReportSummary.js
//responsible for calculating the financial summary of the inventory report.
//groups sold products by category and type and calculates their profitability.

const dbSingleton = require("../../../../../dbSingleton");
const db = dbSingleton.getConnection();

//get the sales and profitability of each product
function getProductProfitability(from, to, callback) {
  const query = `select i.product_id, i.name, i.category, i.type, i.cost_price,
    sum(oi.quantity) as units_sold,
    round(sum(oi.quantity) * i.cost_price, 2) as total_cost,
    round(sum(oi.total_price), 2) as total_sales,
    round(sum(oi.total_price) - (sum(oi.quantity) * i.cost_price), 2) as profit
    from inventory i
    inner join order_items oi on i.product_id = oi.product_id
    inner join orders o on oi.order_id = o.order_id
    where o.status in ('PAID', 'SHIPPED', 'COMPLETED') and oi.status = 'Active'
      and o.created_at >= ?
      and o.created_at < date_add(?, interval 1 day)
    group by i.product_id, i.name, i.category, i.type, i.cost_price
    order by i.category, i.type, i.name`;

  db.query(query, [from, to], (err, rows) => {
    if (err) return callback(err);
    callback(null, rows);
  });
}

//format the products financial data
function formatProducts(products) {
  return products.map((product) => ({
    product_id: product.product_id,
    name: product.name,
    category: product.category,
    type: product.type,
    unitsSold: Number(product.units_sold),
    costPrice: Number(product.cost_price),
    totalCost: Number(product.total_cost),
    totalSales: Number(product.total_sales),
    profit: Number(product.profit),
  }));
}

//calculate the sum of a selected field
function sumField(products, field) {
  return products.reduce((sum, product) => sum + product[field], 0);
}

//calculate the financial summary
function calculateFinancialSummary(products) {
  const totalUnitsSold = sumField(products, "unitsSold");
  const totalCost = sumField(products, "totalCost");
  const totalSales = sumField(products, "totalSales");

  const totalProfit = totalSales - totalCost;

  return {
    totalUnitsSold,
    totalCost: Number(totalCost.toFixed(2)),
    totalSales: Number(totalSales.toFixed(2)),
    totalProfit: Number(totalProfit.toFixed(2)),
  };
}

//find or add a category
function getCategory(categories, product) {
  let category = categories.find((item) => item.category === product.category);

  if (!category) {
    category = {
      category: product.category,
      types: [],
    };

    categories.push(category);
  }

  return category;
}

//find or add a category type
function getCategoryType(category, product) {
  let type = category.types.find((item) => item.type === product.type);

  if (!type) {
    type = {
      type: product.type,
      products: [],
    };

    category.types.push(type);
  }

  return type;
}

//add a product to its category type
function addProductToCategory(categories, product) {
  const category = getCategory(categories, product);
  const type = getCategoryType(category, product);

  type.products.push(product);
}

//calculate the financial summary of a category and its types
function calculateCategorySummary(category) {
  category.types.forEach((type) => {
    type.summary = calculateFinancialSummary(type.products);
  });

  const categoryProducts = category.types.flatMap((type) => type.products);

  category.summary = calculateFinancialSummary(categoryProducts);
}

//group products by categories and category types
function groupProductsByCategory(products) {
  const categories = [];

  products.forEach((product) => {
    addProductToCategory(categories, product);
  });

  categories.forEach((category) => {
    calculateCategorySummary(category);
  });

  return categories;
}

//get the full inventory report summary
function getInventorySummary(from, to, callback) {
  getProductProfitability(from, to, (err, rows) => {
    if (err) return callback(err);

    try {
      const products = formatProducts(rows);
      const financialSummary = calculateFinancialSummary(products);
      const categories = groupProductsByCategory(products);

      callback(null, {
        ...financialSummary,
        categories,
      });
    } catch (error) {
      return callback(error);
    }
  });
}

module.exports = getInventorySummary;
