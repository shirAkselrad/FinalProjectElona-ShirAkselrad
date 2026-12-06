//calculateSalesPerformance.js
//responsible for calculating the sales performance of each product.
//checks the sales targets and counts sold units during the sales period.

//check if the product has valid sales targets
const validateSalesTarget = (product) => {
  const target = Number(product.min_sales);
  const days = Number(product.sales_check_days);

  return (
    product.sales_check_date &&
    Number.isFinite(target) &&
    target > 0 &&
    Number.isFinite(days) &&
    days > 0
  );
};

//calculate the sales monitoring period
const calculateSalesPeriod = (product) => {
  const checkDate = new Date(product.sales_check_date);
  if (isNaN(checkDate.getTime())) return null;

  checkDate.setHours(0, 0, 0, 0);

  const startDate = new Date(checkDate);
  startDate.setDate(startDate.getDate() - Number(product.sales_check_days));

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
  if (!validateSalesTarget(product)) return null;

  const period = calculateSalesPeriod(product);
  if (!period) return null;

  const sold = calculateSoldUnits(product, orderItems, period);

  return {
    product_id: product.product_id,
    name: product.name,
    category: product.category,
    type: product.type,
    min_sales: Number(product.min_sales),
    sales_check_days: Number(product.sales_check_days),
    units_sold: sold,
  };
};

//calculate sales performance for all products
const calculateAllProductsPerformance = (products, orderItems) => {
  return products
    .map((product) => calculateProductPerformance(product, orderItems))
    .filter((product) => product !== null);
};

module.exports = calculateAllProductsPerformance;
