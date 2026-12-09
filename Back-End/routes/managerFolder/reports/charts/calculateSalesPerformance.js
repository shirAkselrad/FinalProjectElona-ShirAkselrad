//calculateSalesPerformance.js
//responsible for calculating the sales performance of each product.
//counts sold units during the configured sales monitoring period.

//check if the product has a valid sales target
const validateSalesTarget = (product) => {
  const target = Number(product.min_sales);

  return (
    product.min_sales != null &&
    product.min_sales !== "" &&
    Number.isFinite(target) &&
    target >= 0
  );
};

//calculate the rolling sales monitoring period
const calculateSalesPeriod = (product) => {
  const days = Number(product.sales_check_days);

  if (!Number.isFinite(days) || days <= 0) return null;

  const checkDate = new Date();
  const startDate = new Date(checkDate);

  startDate.setDate(startDate.getDate() - days);

  return { startDate, checkDate };
};

//count the sold units during the sales period
const calculateSoldUnits = (product, orderItems, period) => {
  let sold = 0;

  orderItems.forEach((item) => {
    if (String(item.product_id) !== String(product.product_id)) return;

    const orderDate = new Date(item.created_at);

    if (orderDate >= period.startDate && orderDate < period.checkDate)
      sold += Number(item.quantity);
  });

  return sold;
};

//calculate sales performance for a product
const calculateProductPerformance = (product, orderItems) => {
  const period = calculateSalesPeriod(product);

  return {
    product_id: product.product_id,
    name: product.name,
    category: product.category,
    type: product.type,
    min_sales: validateSalesTarget(product) ? Number(product.min_sales) : null,
    sales_check_days: Number(product.sales_check_days) || null,
    units_sold: period ? calculateSoldUnits(product, orderItems, period) : null,
  };
};

//calculate sales performance for all products
const calculateAllProductsPerformance = (products, orderItems) => {
  return products.map((product) =>
    calculateProductPerformance(product, orderItems),
  );
};

module.exports = calculateAllProductsPerformance;
