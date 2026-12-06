//inventory.js
//responsible for preparing inventory filters and calculating stock counts.

//get the available categories and types
function getCategoryOptions(categories, selectedCategory) {
  const selectedCategoryData = categories.find(
    (category) => category.name === selectedCategory,
  );

  return {
    categoryOptions: [
      "All Categories",
      ...categories.map((category) => category.name),
    ],
    typeOptions: [
      "All Types",
      ...(selectedCategoryData?.types || []).map((type) => type.name),
    ],
  };
}

//prepare a filter object
function createFilter(title, options, selected, setSelected, defaultValue) {
  return {
    title,
    options,
    selected,
    setSelected,
    defaultValue,
  };
}

//prepare all inventory filters
function buildInventoryFilters(filterState, settings) {
  const { query, setters } = filterState;
  const { categories, statusOptions, stockOptions } = settings;
  const { categoryOptions, typeOptions } = getCategoryOptions(
    categories,
    query.category,
  );

  return [
    createFilter(
      "CATEGORY",
      categoryOptions,
      query.category,
      setters.setCategory,
      "All Categories",
    ),
    {
      ...createFilter(
        "TYPE",
        typeOptions,
        query.type,
        setters.setType,
        "All Types",
      ),
      nested: true,
    },
    createFilter(
      "STATUS",
      statusOptions,
      query.status,
      setters.setStatus,
      "All Statuses",
    ),
    createFilter(
      "STOCK",
      stockOptions,
      query.stock,
      setters.setStock,
      "All Stock",
    ),
  ];
}

//count the active inventory filters
function getActiveFilterCount(filters) {
  return filters.filter((filter) => filter.selected !== filter.defaultValue)
    .length;
}

//check if the product is out of stock
function isOutOfStock(product) {
  return Number(product.quantity) === 0;
}

//check if the product has low stock
function isLowStock(product) {
  return (
    Number(product.quantity) > 0 &&
    Number(product.restock_required) === 1 &&
    Number(product.quantity) <= Number(product.min_stock ?? 0)
  );
}

//check if the product has normal stock
function isNormalStock(product) {
  return (
    Number(product.quantity) > 0 &&
    (Number(product.restock_required ?? 0) !== 1 ||
      Number(product.quantity) > Number(product.min_stock ?? 0))
  );
}

//calculate the inventory stock counts
function getStockCounts(inventory) {
  return {
    outOfStockCount: inventory.filter(isOutOfStock).length,
    lowStockCount: inventory.filter(isLowStock).length,
    normalStockCount: inventory.filter(isNormalStock).length,
  };
}

//prepare a legend item
function createLegendItem(label, count, className) {
  return { label, count, className };
}

//prepare the inventory legend items
function getLegendItems(inventory, styles) {
  const counts = getStockCounts(inventory);

  return [
    createLegendItem(
      "Out of Stock", counts.outOfStockCount, styles.outOfStock,
    ),
    createLegendItem(
      "Low Stock", counts.lowStockCount, styles.lowStock,
    ),
    createLegendItem(
      "Normal Stock", counts.normalStockCount, styles.normalStock,
    ),
  ];
}
export { buildInventoryFilters, getActiveFilterCount, getLegendItems };
