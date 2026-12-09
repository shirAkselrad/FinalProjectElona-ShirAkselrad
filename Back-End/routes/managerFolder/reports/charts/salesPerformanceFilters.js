//salesPerformanceFilters.js
//responsible for filtering sales performance results.
//creates the filter options and calculates the maximum values.

//check category and type filters
const checkCategoryFilters = (product, filters) => {
  const { category, type } = filters;

  if (category && category !== "All Categories")
    if (product.category !== category) return false;

  if (type && type !== "All Types") if (product.type !== type) return false;

  return true;
};

//check if the value is within the selected range
const checkRange = (value, min, max) => {
  const hasMin = min != null && min !== "";
  const hasMax = max != null && max !== "";

  if (!hasMin && !hasMax) return true;

  if (value == null) return false;

  if (hasMin && value < Number(min)) return false;

  if (hasMax && value > Number(max)) return false;

  return true;
};

//filter sales performance results
const filterPerformance = (performance, filters) => {
  return performance.filter((product) => {
    return (
      checkCategoryFilters(product, filters) &&
      checkRange(product.sales_check_days, filters.minDays, filters.maxDays) &&
      checkRange(product.units_sold, filters.minQuantity, filters.maxQuantity)
    );
  });
};

//get category filter options
const getCategoryOptions = (products) => {
  const categories = [];

  products.forEach((product) => {
    if (product.category && !categories.includes(product.category))
      categories.push(product.category);
  });

  return categories.sort();
};

//get type filter options according to the selected category
const getTypeOptions = (products, category) => {
  const types = [];

  if (!category || category === "All Categories") return types;

  products.forEach((product) => {
    if (
      product.category === category &&
      product.type &&
      !types.includes(product.type)
    )
      types.push(product.type);
  });

  return types.sort();
};

//get the maximum value for a selected field
const getMaxValue = (performance, field) => {
  return performance.reduce((max, product) => {
    return Math.max(max, Number(product[field]) || 0);
  }, 0);
};

module.exports = {
  filterPerformance,
  getCategoryOptions,
  getTypeOptions,
  getMaxValue,
};
