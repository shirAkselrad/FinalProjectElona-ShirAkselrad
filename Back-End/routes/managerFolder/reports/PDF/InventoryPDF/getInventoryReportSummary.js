const dbSingleton = require("../../../../../dbSingleton");
const db = dbSingleton.getConnection();

//getting the sales and profitability of each product
function getProductProfitability(from, to, callback) {
  const query = `
    select
      i.product_id,
      i.name,
      i.category,
      i.type,
      i.cost_price,
      sum(oi.quantity) as units_sold,
      round(sum(oi.quantity) * i.cost_price, 2) as total_cost,
      round(sum(oi.total_price), 2) as total_sales,
      round(
        sum(oi.total_price) -
        (sum(oi.quantity) * i.cost_price),
        2
      ) as profit
    from inventory i
    inner join order_items oi
      on i.product_id = oi.product_id
    inner join orders o
      on oi.order_id = o.order_id
    where o.status in ('PAID', 'SHIPPED', 'COMPLETED')
      and oi.status = 'Active'
      and o.created_at >= ?
      and o.created_at < date_add(?, interval 1 day)
    group by
      i.product_id,
      i.name,
      i.category,
      i.type,
      i.cost_price
    order by i.category, i.type, i.name
  `;

  db.query(query, [from, to], (err, rows) => {
    if (err) return callback(err);

    callback(null, rows);
  });
}

//formatting products financial data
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

//calculating financial summary
function calculateFinancialSummary(products) {
  const totalUnitsSold = products.reduce(
    (sum, product) => sum + product.unitsSold,
    0,
  );

  const totalCost = products.reduce(
    (sum, product) => sum + product.totalCost,
    0,
  );

  const totalSales = products.reduce(
    (sum, product) => sum + product.totalSales,
    0,
  );

  const totalProfit = totalSales - totalCost;

  return {
    totalUnitsSold,
    totalCost: Number(totalCost.toFixed(2)),
    totalSales: Number(totalSales.toFixed(2)),
    totalProfit: Number(totalProfit.toFixed(2)),
  };
}

//grouping products by categories and subcategories
function groupProductsByCategory(products) {
  const categories = [];

  products.forEach((product) => {
    //checking if the main category already exists
    let category = categories.find(
      (item) => item.category === product.category,
    );

    if (!category) {
      category = {
        category: product.category,
        types: [],
      };

      categories.push(category);
    }

    //checking if the subcategory already exists
    let type = category.types.find((item) => item.type === product.type);

    if (!type) {
      type = {
        type: product.type,
        products: [],
      };

      category.types.push(type);
    }

    //adding the product to its subcategory
    type.products.push(product);
  });

  //calculating financial summary for each category and type
  categories.forEach((category) => {
    category.types.forEach((type) => {
      type.summary = calculateFinancialSummary(type.products);
    });

    const categoryProducts = category.types.flatMap((type) => type.products);

    category.summary = calculateFinancialSummary(categoryProducts);
  });

  return categories;
}

//getting the full inventory report summary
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
